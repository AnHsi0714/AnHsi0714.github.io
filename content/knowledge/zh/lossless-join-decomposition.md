## 怎麼判斷

把 R 拆成 R1、R2 時，兩張表的共同屬性要能決定其中一張表的其餘屬性：

R1 ∩ R2 → R1 − R2，或 R1 ∩ R2 → R2 − R1

## 例子：TEACH 的兩種拆法

<figure>
  <img src="/images/knowledge/lossless-join-decomposition/teach-join.svg" alt="TEACH 的兩種分解合併回來的結果：D1 多出兩筆假資料，D3 剛好還原原表" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">紅色兩列是假資料；綠色剛好等於原本的 TEACH</figcaption>
</figure>

- **D1** 共同屬性是 Student，但 Student 決定不了 Instructor 或 Course，Amy 的兩位老師和兩門課被交叉配對，多出兩筆假資料。
- **D3** 共同屬性是 Instructor，而 Instructor → Course 成立，合併回來剛好是原表。
