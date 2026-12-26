import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { flushSync } from "react-dom";
import type { Artwork } from "../../types/content";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const SPEED = 1; // px / frame
const RESUME_DELAY = 400; // ms，拖曳／滾輪／hover 結束後多久恢復自動橫移
const MAX_RECYCLE_PER_CALL = 30; // 單次 recycleIfNeeded 最多回收幾件

// 對應 GalleryGrid.module.scss 的 .wallRow[data-row="1"/"2"] margin-left（磚牆式
// 交錯排列）。單靠 CSS margin 會讓那幾列進場時露出一截空牆，這裡把初始位移
// 直接推進到等同 margin 的距離，跳過「走過去」填滿的過程。
const ROW_STAGGER_RATIOS = [0, 0.15, 0.07];

export interface WallSlot {
  artwork: Artwork;
  imageSrc: string;
}

// 每件作品只出現一份：捲出左緣就從隊伍前端移走、扣掉等量位移（畫面不跳動），
// 接到目前最短的那一列尾端排隊，同時换下一張截圖。
function pickRandomImageIndex(artwork: Artwork) {
  return Math.floor(Math.random() * artwork.images.length);
}

function distributeInitialRows(artworks: Artwork[], rowCount: number): WallSlot[][] {
  const rows: WallSlot[][] = Array.from({ length: rowCount }, () => []);
  artworks.forEach((artwork, i) => {
    rows[i % rowCount].push({
      artwork,
      imageSrc: artwork.images[pickRandomImageIndex(artwork)],
    });
  });
  return rows;
}

// slug 順序沒變、只是 artwork 物件換了新參照時用（例如切語言，中英文是兩份
// 獨立 JSON，見 useLocalized）：只換每個 slot 的 artwork，版位跟目前截圖都
// 不動，避免被誤判成「清單變了」而重新洗牌、重挑隨機圖。
function remapArtworks(rows: WallSlot[][], artworks: Artwork[]): WallSlot[][] {
  const bySlug = new Map(artworks.map((artwork) => [artwork.slug, artwork]));
  return rows.map((row) =>
    row.map((slot) => {
      const updated = bySlug.get(slot.artwork.slug);
      return updated ? { artwork: updated, imageSrc: slot.imageSrc } : slot;
    }),
  );
}

export function useWallAutoScroll(artworks: Artwork[], rowCount: number) {
  const wallRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const distancesRef = useRef<number[]>([]);
  // 每列錯位下限（px）：當 distancesRef 起始值，wheel 往回捲時也拿它夾值。
  const staggerOffsetsRef = useRef<number[]>([]);
  const isDraggingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartDistancesRef = useRef<number[]>([]);
  const draggedRef = useRef(false);

  // 進出作品脈絡時 .wall 會卸載再重新掛載成新元素，原生 wheel 監聽器要跟著
  // 換綁，所以除了 ref 也把元素存進 state 讓 effect 重跑。卸載時 mouseleave
  // 不會觸發，順手清掉 hover 狀態，免得回來後自動橫移一直停著。
  const [wallEl, setWallEl] = useState<HTMLDivElement | null>(null);
  const setWallRef = useCallback((el: HTMLDivElement | null) => {
    wallRef.current = el;
    setWallEl(el);
    if (!el) isHoveringRef.current = false;
  }, []);

  const [rows, setRows] = useState<WallSlot[][]>(() =>
    distributeInitialRows(artworks, rowCount),
  );
  // rows state 更新是非同步的，回收當下需要即時讀最新內容，額外鏡射一份。
  const rowsRef = useRef(rows);
  rowsRef.current = rows;

  // 作品數量太少、內容撐不滿展牆時整批凍結＋放大（見 CSS .wall[data-sparse]）。
  const sparseRef = useRef(false);

  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const setRowRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      rowRefs.current[index] = el;
    },
    [],
  );

  const applyTransforms = useCallback(() => {
    rowRefs.current.forEach((row, i) => {
      const distance = distancesRef.current[i] ?? 0;
      if (!row) return;
      row.style.transform = `translateX(${-distance}px)`;
    });
  }, []);

  // 內容量最少的那一列夠不夠寬，決定要不要進 sparse 模式（判斷而已，實際
  // 凍結／置中交給 CSS）。
  const recalcSparse = useCallback(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const wallWidth = wall.clientWidth;
    if (!wallWidth) return;

    let minSpan = Infinity;
    for (const row of rowRefs.current) {
      if (!row) continue;
      const first = row.firstElementChild as HTMLElement | null;
      const last = row.lastElementChild as HTMLElement | null;
      if (!first || !last) {
        minSpan = 0;
        continue;
      }
      const span = last.getBoundingClientRect().right - first.getBoundingClientRect().left;
      if (span < minSpan) minSpan = span;
    }

    // 門檻從 0.9 降到 0.55：0.9 對現有作品量太嚴，滿版寬螢幕下常誤判成撐不滿。
    const isSparse = Number.isFinite(minSpan) && minSpan < wallWidth * 0.55;
    sparseRef.current = isSparse;
    wall.dataset.sparse = isSparse ? "true" : "false";
  }, []);

  // 依展牆寬度算出各列錯位下限，寫進 staggerOffsetsRef 並回傳當起始位移。
  const resetStagger = useCallback(() => {
    const wall = wallRef.current;
    const wallWidth = wall?.clientWidth ?? 0;
    const offsets = Array.from(
      { length: rowCount },
      (_, i) => wallWidth * (ROW_STAGGER_RATIOS[i] ?? 0),
    );
    staggerOffsetsRef.current = offsets;
    return offsets;
  }, [rowCount]);

  // slug 順序沒變（多半是切語言）只 remapArtworks；順序真的變了（篩選／
  // 排序）才重新洗版位跟隨機截圖。擋掉掛載後第一次執行，避免蓋掉 useState
  // 已經挑好的初始截圖。
  const didInitRef = useRef(false);
  const slugKeyRef = useRef("");
  useEffect(() => {
    const slugKey = artworks.map((artwork) => artwork.slug).join("|");

    if (!didInitRef.current) {
      didInitRef.current = true;
      slugKeyRef.current = slugKey;
      requestAnimationFrame(() => {
        distancesRef.current = resetStagger();
        applyTransforms();
        recalcSparse();
      });
      return;
    }

    if (slugKey === slugKeyRef.current) {
      const remapped = remapArtworks(rowsRef.current, artworks);
      setRows(remapped);
      rowsRef.current = remapped;
      return;
    }

    slugKeyRef.current = slugKey;
    const next = distributeInitialRows(artworks, rowCount);
    distancesRef.current = resetStagger();
    setRows(next);
    rowsRef.current = next;
    requestAnimationFrame(() => {
      applyTransforms();
      recalcSparse();
    });
  }, [artworks, rowCount, applyTransforms, recalcSparse, resetStagger]);

  // 視窗尺寸改變也可能讓 sparse 判斷結果變化，重新量一次。
  useEffect(() => {
    window.addEventListener("resize", recalcSparse);
    return () => window.removeEventListener("resize", recalcSparse);
  }, [recalcSparse]);

  // 找到作品目前所在列，把那一列的位移量設到「這件作品置中」，不做動畫。
  const scrollToSlug = useCallback((slug: string) => {
    const wall = wallRef.current;
    if (!wall) return;
    for (let i = 0; i < rowRefs.current.length; i++) {
      const row = rowRefs.current[i];
      const tile = row?.querySelector<HTMLElement>(`[data-slug="${slug}"]`);
      if (!tile) continue;
      distancesRef.current[i] =
        tile.offsetLeft + tile.offsetWidth / 2 - wall.clientWidth / 2;
      applyTransforms();
      return;
    }
  }, [applyTransforms]);

  const pause = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = null;
  }, []);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      resumeTimerRef.current = null;
    }, RESUME_DELAY);
  }, []);

  // 回收一件滑出左緣的作品（移到目前最短的那一列尾端排隊），有回收回傳
  // true。flushSync 立刻同步畫出來，避免下一幀 transform 已更新、DOM 還沒
  // 跟上而閃一下，也讓呼叫端可以接著再量下一件。
  const recycleOne = useCallback((wallLeft: number) => {
    for (let i = 0; i < rowRefs.current.length; i++) {
      const row = rowRefs.current[i];
      const front = row?.firstElementChild as HTMLElement | null;
      if (!row || !front) continue;
      const frontRect = front.getBoundingClientRect();
      if (frontRect.right > wallLeft) continue; // 還沒完全滑出去，不用回收

      const second = front.nextElementSibling as HTMLElement | null;
      const shift = second
        ? second.getBoundingClientRect().left - frontRect.left
        : frontRect.width;
      distancesRef.current[i] -= shift;

      // 最右緣位置最小（最快見底）的那一列當接收者。
      let targetIndex = 0;
      let smallestRight = Infinity;
      for (let j = 0; j < rowRefs.current.length; j++) {
        const candidateRow = rowRefs.current[j];
        const lastTile = candidateRow?.lastElementChild as HTMLElement | null;
        const right = lastTile
          ? lastTile.getBoundingClientRect().right
          : wallLeft; // 空列視為最需要補件
        if (right < smallestRight) {
          smallestRight = right;
          targetIndex = j;
        }
      }

      const current = rowsRef.current;
      const recycled = current[i][0];
      const nextRows = current.map((r) => r.slice());
      nextRows[i].shift();
      // 依序換下一張截圖（只有一張就保持不變）。
      const images = recycled.artwork.images;
      const currentImageIndex = images.indexOf(recycled.imageSrc);
      const nextImageIndex = (currentImageIndex + 1) % images.length;
      nextRows[targetIndex].push({
        artwork: recycled.artwork,
        imageSrc: images[nextImageIndex],
      });

      flushSync(() => setRows(nextRows));
      rowsRef.current = nextRows;
      applyTransforms();
      return true;
    }
    return false;
  }, [applyTransforms]);

  // 滾輪／拖曳一次可以位移好幾百 px，一次滑出左緣的作品不只一件；每次只回收
  // 一件的話補件速度趕不上滑動速度，一直往後滑會把整列捲光。這裡反覆回收到
  // 沒有作品需要處理為止，上限只是防呆（每件都要 flushSync 同步重繪，單次
  // 呼叫不能無限做下去，剩下的留給下一幀的 tick 接著補）。
  const recycleIfNeeded = useCallback(() => {
    if (sparseRef.current) return; // sparse 模式整批凍結
    const wall = wallRef.current;
    if (!wall) return;
    const wallLeft = wall.getBoundingClientRect().left;

    for (let n = 0; n < MAX_RECYCLE_PER_CALL; n++) {
      if (!recycleOne(wallLeft)) return;
    }
  }, [recycleOne]);

  // 進入 sparse 後 recycleIfNeeded 不會再被呼叫，沒有事件能讓它自己重新
  // 量測修正，這裡固定每隔 500ms 主動重算一次，避免誤判卡住出不來。
  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf: number;
    let lastSparseCheck = 0;
    const tick = (now: number) => {
      if (now - lastSparseCheck > 500) {
        lastSparseCheck = now;
        recalcSparse();
      }
      const manuallyPaused =
        isHoveringRef.current || isDraggingRef.current || resumeTimerRef.current;
      if (!manuallyPaused && !sparseRef.current) {
        for (let i = 0; i < distancesRef.current.length; i++) {
          distancesRef.current[i] += SPEED;
        }
        applyTransforms();
        recycleIfNeeded();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion, applyTransforms, recycleIfNeeded, recalcSparse]);

  // 滾輪映射成橫向移動；React 的合成 wheel 監聽器預設是 passive，
  // preventDefault 不會生效，改用原生監聽器手動掛 { passive: false }。
  useEffect(() => {
    const wall = wallEl;
    if (!wall) return;
    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      pause();
      for (let i = 0; i < distancesRef.current.length; i++) {
        // 夾到該列的錯位起點（非 0），避免捲回露出空白牆面。
        const floor = staggerOffsetsRef.current[i] ?? 0;
        distancesRef.current[i] = Math.max(
          floor,
          distancesRef.current[i] + event.deltaY,
        );
      }
      applyTransforms();
      recycleIfNeeded();
      scheduleResume();
    };
    wall.addEventListener("wheel", handleWheel, { passive: false });
    return () => wall.removeEventListener("wheel", handleWheel);
  }, [wallEl, pause, scheduleResume, applyTransforms, recycleIfNeeded]);

  // 拖曳：監聽器掛在 window（不是 .wall），也不呼叫 setPointerCapture——
  // 曾經掛在 .wall 上呼叫過，結果放開滑鼠那下的 click 被整個重新導向到
  // .wall 自己，tile 的 onClick 完全收不到事件。
  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const delta = dragStartXRef.current - event.clientX;
      // 移動超過幾像素才算拖曳，避免點擊被誤判成拖曳而擋掉 tile 的 click。
      if (Math.abs(delta) > 4) draggedRef.current = true;
      for (let i = 0; i < distancesRef.current.length; i++) {
        distancesRef.current[i] = (dragStartDistancesRef.current[i] ?? 0) + delta;
      }
      applyTransforms();
      recycleIfNeeded();
    };
    const handleUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      scheduleResume();
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [scheduleResume, applyTransforms, recycleIfNeeded]);

  const wallHandlers = {
    onMouseEnter: () => {
      isHoveringRef.current = true;
      pause();
    },
    onMouseLeave: () => {
      isHoveringRef.current = false;
      scheduleResume();
    },
    onPointerDown: (event: ReactPointerEvent) => {
      isDraggingRef.current = true;
      draggedRef.current = false;
      dragStartXRef.current = event.clientX;
      dragStartDistancesRef.current = distancesRef.current.slice();
    },
  };

  return {
    wallRef: setWallRef,
    setRowRef,
    rows,
    scrollToSlug,
    wallHandlers,
    wasDragged: () => draggedRef.current,
  };
}
