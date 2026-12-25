# 兩出局一壘有人該不該跑：中職教練的跑壘決策指南

## 相關連結

簡報下載：<a href="/other/cpbl-steal-decision/%E5%85%A9%E5%87%BA%E5%B1%80%E4%B8%80%E5%A3%98%E6%9C%89%E4%BA%BA%E8%A9%B2%E4%B8%8D%E8%A9%B2%E8%B7%91%EF%BC%9A%E4%B8%AD%E8%81%B7%E6%95%99%E7%B7%B4%E7%9A%84%E8%B7%91%E5%A3%98%E6%B1%BA%E7%AD%96%E6%8C%87%E5%8D%97.pdf" download="兩出局一壘有人該不該跑：中職教練的跑壘決策指南.pdf">PDF（約 6.5 MB）</a>

整合報告入口：[all-leagues-report](https://anhsi0714.github.io/CPBL2outStealDecision/reports/all-leagues-report.html)。三個聯盟各有一組報告，下表可以直接跳到指定聯盟與球季：

| 聯盟 | 盜壘決策報告                                                                                                                                                                                                                                                                                                                                                                                          | RE24 矩陣                                                                                                                                                                                                                                                                                                                                                                                 | 勝率矩陣                                                                                              | WPA 版門檻                                                                                              |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| CPBL | [2023](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-steal-decision-2023.html) · [2024](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-steal-decision-2024.html) · [2025](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-steal-decision-2025.html) · [2026](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-steal-decision-2026.html) | [2023](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-re24-matrix-2023.html) · [2024](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-re24-matrix-2024.html) · [2025](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-re24-matrix-2025.html) · [2026](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-re24-matrix-2026.html) | [四季合併](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-win-expectancy-matrix.html) | [四季合併](https://anhsi0714.github.io/CPBL2outStealDecision/reports/cpbl-wpa-decision-thresholds.html) |
| KBO  | [2023](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-steal-decision-2023.html) · [2024](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-steal-decision-2024.html) · [2025](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-steal-decision-2025.html) · [2026](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-steal-decision-2026.html)     | [2023](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-re24-matrix-2023.html) · [2024](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-re24-matrix-2024.html) · [2025](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-re24-matrix-2025.html) · [2026](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-re24-matrix-2026.html)     | [四季合併](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-win-expectancy-matrix.html)  | [四季合併](https://anhsi0714.github.io/CPBL2outStealDecision/reports/kbo-wpa-decision-thresholds.html)  |
| MLB  | [2023](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-steal-decision-2023.html) · [2024](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-steal-decision-2024.html) · [2025](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-steal-decision-2025.html) · [2026](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-steal-decision-2026.html)     | [2023](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-re24-matrix-2023.html) · [2024](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-re24-matrix-2024.html) · [2025](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-re24-matrix-2025.html) · [2026](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-re24-matrix-2026.html)     | [四季合併](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-win-expectancy-matrix.html)  | [四季合併](https://anhsi0714.github.io/CPBL2outStealDecision/reports/mlb-wpa-decision-thresholds.html)  |

## 專案簡介

這是參加「2026 台灣棒球數據分析競賽」現場戰術分析組的專案，入圍決賽。

我們想知道的是**什麼時候適合盜壘**：中華職棒（CPBL）第 1–8 局、兩出局、僅一壘有人時，這一跑到底值不值得？為了回答這個問題，才進一步算出盜壘要成功幾成才划算（損益兩平成功率），並看這個門檻會隨打者棒次、打者類型、局數與比分怎麼變。後來把同一套方法延伸到 KBO 與 MLB，做跨聯盟比較。

傳統的 <span data-term="re24">RE24</span> 只看盜壘發生後、當半局結束前的得分期望值，卻忽略了一件事：兩出局時盜壘失敗會形成第三出局，當事打者的打席沒打完，要留到下一局重新開始。這等於用「打序整體往後延一棒」換掉當下的出局風險，也就是<span data-term="retention-effect">保留效應</span>，這是我們想補上的核心貢獻。

以 2025 年 CPBL 來說，只算這半局的傳統 RE24 門檻是 70.2%，把保留效應算進去之後降到 58.5%，低了超過 10 個百分點。盜壘不只是會不會被抓，還要看打席的價值，以及打線會不會被卡住。

### 一個真實的例子

2025 年 5 月 10 日，味全龍對樂天桃猿，第 5 局下半，平手、兩出局、一壘有人。打擊區是第 8 棒林辰勳，一壘跑者張政禹賽前累計盜壘成功率 71.4%（21 次）。這時該不該下達盜壘戰術？以下會用這一局說明整套方法。

### 保留效應：強棒多快輪到

兩出局時有兩種出局，下一局會從不同棒次開始：打者自己出局，打席已經用掉，下一局由下一棒開始；盜壘被刺，打者的打席沒完成，下一局還是由他開始。以例子中的第 8 棒來說，盜壘被刺時下一局從第 8 棒開始，要等 2 棒才輪到棒頭；他自己打出局則從第 9 棒開始，只要等 1 棒。

<figure>
  <img src="/images/projects/cpbl-steal-decision/lineup-delay.png" width="1297" height="544" alt="盜壘被刺時下一局從第 8 棒開始，依序第 8、9、1、2 棒，要等 2 棒才輪到棒頭；打者自己打出局時下一局從第 9 棒開始，依序第 9、1、2 棒，只等 1 棒。粉紅為前段棒次（1–5 棒），灰色為後段棒次（6–9 棒）" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">第 8 棒打擊時盜壘被刺，下一局要多墊一棒才輪到棒頭</figcaption>
</figure>

### 相反的兩股力

要不要跑，同時受兩股方向相反的力量影響：

|          | 傾向別跑                                                   | 傾向該跑                                                                   |
| -------- | ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| **打者能力** | 長打型、重砲手：長打與全壘打多，跑者在一壘也送得回來，盜壘價值低 | 巧打型、短槍手：一壘安打能把二壘跑者送回、送不回一壘跑者，先偷上二壘才有機會直接得分 |
| **保留效應** | 後段棒次被保留：下一局要多墊一棒才輪到棒頭                 | 前段棒次被保留：下一局多打一次強棒、少打一次棒尾                           |

第 4 棒和第 8、9 棒的門檻都偏高，但理由正好相反，就是這兩股力造成的。

## 研究方法

分析分三層：

1. **篩選情境**：從逐球資料找出第 1–8 局、兩出局、僅一壘有人的打席（第 9 局與延長賽不納入，因為那時保留效應不成立）。CPBL 2023–2026 四季共 1,380 場、7,191 個符合情境的打席；2025 年為 360 場、1,877 個打席、盜壘嘗試 249 次
2. **打者決策模擬**：用每位打者個人的一壘安打、二壘安打、三壘安打、全壘打、保送觸身、出局機率，以<span data-term="monte-carlo">蒙地卡羅模擬</span>同時跑「盜壘成功」「盜壘失敗」「不跑」三條路線，每個情境重跑 2,000 次，取後續得分的平均，算出<span data-term="break-even-success-rate">損益兩平成功率</span>。盜壘失敗後下一局由誰先打要看打序，表格算不出來，所以模擬會一路跑到同一隊的下一個進攻半局結束
3. **分組比較**：依打序位置（前段 1–5 棒、後段 6–9 棒）與打者類型分組，用 <span data-term="mann-whitney-u">Mann-Whitney U 檢定</span>比較各組門檻中位數是否有顯著差異。打者類型用 <span data-term="iso">ISO</span> 代理長打力、用 BB% 代理選球力，刻意不用 <span data-term="slg">SLG</span> 與 <span data-term="obp">OBP</span>，避免兩個指標高度重疊

### 三種情況怎麼算

把同一個比賽瞬間拆成三條平行路線，各自模擬到下一個進攻半局結束，取平均期望得分。門檻的算法是：

p\* = (V不跑 − V失敗) ÷ (V成功 − V失敗)

以 2025 年三條路線的全體平均值代入，(0.666 − 0.470) ÷ (0.804 − 0.470) = 58.6%；報告裡則是每個情境各算一個 p\*，再取中位數 58.5%。兩者不同，是因為「先平均再相除」不等於「先逐筆相除再取中位數」。

盜壘失敗的那條路線會把打者留到下一局先打，<span data-term="retention-effect">保留效應</span>就是在這裡放進模型的。

> **計算提醒**：算盜壘成功後的剩餘得分時，起算點要是盜壘成功的那一球，而不是打席或半局開始。否則盜壘之前已經發生的得分也會被算進去，高估盜壘的效益。

<figure>
  <img src="/images/projects/cpbl-steal-decision/branches.png" width="1232" height="644" alt="三種情況怎麼算：盜壘成功 0.804、盜壘失敗 0.470、不盜壘 0.666，全部情境的損益兩平成功率中位數 58.5%" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季範例：成功 0.804、失敗 0.470、不跑 0.666 分，全部情境的損益兩平成功率中位數為 58.5%</figcaption>
</figure>

### 回到例子：把這一局重打 2,000 次

用林辰勳本人 65 個打席的打擊機率（一壘安打 20.6%、長打 3.3%、保送 5.4%、出局 67.1%，並以聯盟平均校正）做<span data-term="monte-carlo">蒙地卡羅模擬</span>，把這一局重打 2,000 次：盜壘成功、盜壘失敗、不跑三條路線平均分別得 0.857、0.462、0.691 分。

門檻 = (0.691 − 0.462) ÷ (0.857 − 0.462) = 57.8%

如果不考慮<span data-term="retention-effect">保留效應</span>，也就是假設他自己打出局、下一局從第 9 棒開始（這條路線的價值是 0.540 分），門檻只有 47.5%。保留效應讓這一棒的門檻多了 10.4 個百分點。

<figure>
  <img src="/images/projects/cpbl-steal-decision/example-threshold.png" width="1297" height="548" alt="門檻 = (0.691 − 0.462) ÷ (0.857 − 0.462) = 57.8%；其中不考慮保留效應的部分為 47.5%（假設他自己打出局，下一局從第 9 棒開始，價值 0.540），加上保留效應再多 10.4 個百分點" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">例子的門檻拆成兩塊：不考慮保留效應 47.5%，保留效應再加 10.4 個百分點</figcaption>
</figure>

### 打者沒有被視為同一個人

每位打者都用自己的打擊結果機率模擬，打席太少的打者則用 50 打席的聯盟平均先驗平滑。所以同一個情境，不同打者算出來的門檻不一樣。

<figure>
  <img src="/images/projects/cpbl-steal-decision/personal.png" width="1232" height="538" alt="打者沒有被視為同一個人：條件式出局成本、期望出局懲罰、保留效應逐棒次數值、平滑先驗" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">報告中的個人化參數：條件式出局成本 0.544 分、期望出局懲罰 0.347 分、平滑先驗 50 PA，以及逐棒次的保留效應（以期望得分表示，第 1–4 棒為正，代表失敗的代價較小；第 6–9 棒為負，第 8 棒使門檻升高 4.1 個百分點）</figcaption>
</figure>

## 研究發現

以下的圖表與數字以 **CPBL 2025 球季**為主要例子，四季合併的結果會另外標明。

四季（2023–2026）的 CPBL 資料裡，**損益兩平門檻中位數落在 54%–59%，實際成功率約 67%–70%**，每一季都比門檻高出 9–16 個百分點。整體而言，兩出局盜壘是划算的，所以問題不在「該不該跑」，而在「哪些時候該跑」。不過實際成功率只來自有選擇發動的嘗試，解讀時要考慮<span data-term="selection-bias">選擇偏誤</span>（見「研究限制」）。

| 球季 | 損益兩平門檻（中位數） | 實際盜壘成功率 | 高出門檻（百分點） |
| ---- | ---------------------- | -------------- | ------------------ |
| 2023 | 59.2%                  | 69.8%          | +10.6              |
| 2024 | 57.3%                  | 67.6%          | +10.3              |
| 2025 | 58.5%                  | 67.1%          | +8.6               |
| 2026 | 54.0%                  | 69.6%          | +15.6              |

- **棒次**：門檻低點在第 1 棒附近，純能力的高點在第 4 棒
- **<span data-term="retention-effect">保留效應</span>**：四季一致，第 8 棒最嚴重
- **打者類型**：單打率愈高門檻愈低，選球力與長打力愈高門檻愈高
- **局數**：第 7、8 局改用勝率判斷後，門檻大幅下降
- **投手**：對左投跑的成功率明顯低於對右投

### 棒次與打者類型

逐棒次看，門檻最低在第 1 棒（55.0%），最高在第 4 棒（61.9%），四季都是第 4 棒相較其他棒次偏高。第 4 棒的門檻高，主要是打者自己的能力在驅動：續打常常靠自己就能多拿分，被保留到下一局也是賺，但不跑的價值實在太高，盜壘被刺反而白白放掉這個打席。第 8、9 棒的門檻也偏高（60.3%、60.0%），理由卻完全相反：是保留效應卡住了打線。

<figure>
  <img src="/images/projects/cpbl-steal-decision/slot-seasons.png" width="1297" height="685" alt="2023 到 2026 四季逐棒次損益兩平門檻折線圖，縱軸為門檻百分比約 51% 到 62%，第 4 棒被紅框標出，標註「2023–2026 的第 4 棒相較於其他棒次門檻偏高」；2026 年整體最低" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2023–2026 逐棒次門檻：第 4 棒相較其他棒次偏高</figcaption>
</figure>

決定門檻的，是打者怎麼上壘。依打者類型分成高、低兩組比較 2025 年的門檻中位數：

| 打者類型                   | 高組門檻 | 低組門檻 | 棒球解讀                                         |
| -------------------------- | -------- | -------- | ------------------------------------------------ |
| 長打力（ISO）              | 60.7%    | 55.7%    | 長打多，跑者在一壘也能被送回，別急著跑           |
| 選球力（BB%）              | 60.0%    | 56.7%    | 保送多，但保送不一定能把跑者送回家               |
| 單打率                     | 55.5%    | 62.8%    | 單打多，跑者先到二壘、單打才容易得分，更值得跑   |
| TTO（三振＋保送＋全壘打）  | 62.3%    | 55.5%    | TTO 高，結果不靠跑者位置，別急著跑               |

- **單打型打者最需要跑者已經在二壘**，高低組門檻差 7.3 個百分點，是四種類型中差距最大的
- 長打、選球、TTO 高的打者門檻都較高，整體打擊能力愈強，愈不該冒險盜壘
- 前段與後段棒次的差距只有 0.3 個百分點，2025 年不顯著

<figure>
  <img src="/images/projects/cpbl-steal-decision/segment.png" width="1232" height="1215" alt="逐棒次損益兩平門檻中位數長條圖與分組比較表" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季逐棒次門檻與六組分組比較（Mann-Whitney U 檢定）</figcaption>
</figure>

棒次和打者類型其實會混在一起，因為教練不是隨機排棒次，棒次也可能和近況有關，教練一般會把近況好的打者排在前面。下圖列出每個棒次中各類高組打者的占比：2025 年第 1 棒有 81% 是高單打率打者、第 4 棒只有 33%，第 4 棒則有 86% 是高長打力（ISO）打者。所以「第 1 棒門檻低、第 4 棒門檻高」有一部分是這兩棒排的人本來就不同，解讀棒次差異時要連同打者類型與近況一起看。

<figure>
  <img src="/images/projects/cpbl-steal-decision/composition.png" width="1232" height="570" alt="各棒次中高長打、高選球、高上壘率、高單打率、高 TTO 打者的占比長條圖" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季各棒次排的打者類型：第 1 棒偏高單打率，第 4 棒偏高長打與高上壘率</figcaption>
</figure>

<span data-term="retention-effect">保留效應</span>讓各棒次的門檻上升或下降多少？2025 年第 1 到第 9 棒依序是 −1、−2、−5、−3、0、+1、+3、+4、+3 個百分點：

- **前段棒次是負值（利多）**：例如保留第 3 棒，等於下一局多打一次第 3 棒、少打一次第 7 棒（以一局約 4 個打席估算）
- **後段棒次是正值（成本）**：被保留是壞事，會卡住打線，讓強棒在下一局更晚出現

<figure>
  <img src="/images/projects/cpbl-steal-decision/retention-by-slot.png" width="1297" height="644" alt="2025 年保留效應讓各棒次門檻上升或下降的百分點長條圖：第 1 到 4 棒為負值 −1、−2、−5、−3，第 5 棒 0，第 6 到 9 棒為正值 +1、+3、+4、+3；前段棒次負值為利多，後段棒次正值為成本" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 年保留效應：前段棒次讓門檻下降，後段棒次讓門檻上升，第 8 棒最多</figcaption>
</figure>

跨四季來看，保留效應的形狀很穩定：第 1–4 棒為負，第 5 棒接近 0，第 6 棒之後翻正，第 8 棒最嚴重（+3.1～4.1 個百分點）。

### 各隊決策品質

用二項檢定比較各隊的實際成功率和門檻中位數，p < 0.05 才判「跑對」或「跑錯」。

2025 年六隊中，只有統一 7-ELEVEn 獅顯著跑對（79.2% 對門檻 58.9%，p = 0.005）。其他五隊只有 27–49 次嘗試，樣本太少，只能說無法判定，不能說他們跑錯。

<figure>
  <img src="/images/projects/cpbl-steal-decision/team.png" width="1232" height="604" alt="各隊決策品質評估表" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季各隊決策機會、盜壘嘗試、實際成功率、95% 信賴區間、門檻與判定</figcaption>
</figure>

### 符合門檻的跑者名單

門檻會隨下一棒是誰，從 55.0% 變到 61.9%，所以每位跑者要逐棒次和自己的成功率比。2025 年 102 位跑者中：

- 24 位不管下一棒是誰都值得跑
- 8 位要看下一棒
- 16 位任何棒次都不建議
- 54 位嘗試不到 5 次，樣本不足

<figure>
  <img src="/images/projects/cpbl-steal-decision/runner.png" width="1232" height="396" alt="符合門檻的跑者名單統計" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季跑者分類：可跑 24、視棒次 8、不建議 16、樣本不足 54</figcaption>
</figure>

### 左投還是右投

投手慣用手不會改變門檻，因為門檻是由打者決定的；它改變的是跑者能不能真的跑贏門檻。

- 2025 年對左投成功率 59.4%，對右投 70.1%，差 10.7 個百分點（Fisher 精確檢定 p = 0.007）
- 四季合併是 62.5% 對 70.9%，差 8.4 個百分點（p < 0.001）
- 四季合併對右投的 70.9% 高於四季門檻約 12–17 個百分點，對左投的 62.5% 只高 3–8 個百分點
- 跑者對左投幾乎沒有調整，四季合併的每球嘗試率只比對右投低約 11%
- 個別跑者差異很大，不能一概認定左投就是壞事

2026 年起的新規則限制了牽制，牽制率確實降了（左投 4.19%、右投 4.63%，前三季是 6.0–8.0%），但成功率沒有跟著上升。目前只能說「無法證實新規則提高成功率」，所以門檻沒有調整。

<figure>
  <img src="/images/projects/cpbl-steal-decision/handedness.png" width="1232" height="421" alt="左投還是右投：對左投成功率 59.4%，對右投 70.1%" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季對左投 130 成功／219 次嘗試，對右投 321 成功／458 次嘗試</figcaption>
</figure>

### 互動試算

報告裡有一個「用一筆代表情境試算」的工具。可以依球員、球隊、局數、棒次、打者類型篩出一筆決策，拖曳成功率滑桿，直接比較盜壘與不跑的期望得分，同時看到該情境的 V成功、V失敗、V不跑，以及打者的個人模型。

<figure>
  <img src="/images/projects/cpbl-steal-decision/explorer.png" width="1232" height="1221" alt="用一筆代表情境試算的互動介面" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">互動試算：篩選一筆決策、拖曳假設成功率，即時比較盜壘與不跑的期望得分</figcaption>
</figure>

### 給教練的建議

整體來說，**打者與棒次定門檻，跑者本事定成功率**。第 4 棒與第 8、9 棒的門檻都偏高，但理由相反：第 4 棒是不跑的價值太高，第 8、9 棒是怕失敗後卡住打線。把結果整理成一張決策表（用 RE 版，也就是「這局與下一局得幾分」計算）：

| 打擊區上的打者 | 建議             | 原因                                 |
| -------------- | ---------------- | ------------------------------------ |
| 第 1、2 棒     | 門檻較低，較易跑 | 多靠單打得分，跑者在二壘才回得來     |
| 第 4 棒        | 門檻偏高         | 長打多，不跑的價值高                 |
| 第 3、5–7 棒   | 看跑者本事       | 兩股力量互相抵銷，或都不明顯         |
| 第 8、9 棒     | 門檻偏高         | 失敗後下一局要多墊一棒才輪到棒頭     |

打者若是單打型，門檻再降；若是長打型或 TTO 高，門檻再升。

回到開頭的例子：林辰勳（第 8 棒）的門檻是 57.8%，跑者張政禹賽前累計成功率 71.4%（21 次），資訊上偏向跑，這次實際也盜壘成功。

使用時有幾點要注意：

- 第 7、8 局應改用勝率判準，門檻大幅降低，不宜直接套用上表，棒次建議在勝率版中也不穩定
- 第 9 棒站在打擊區時別跑，但他上壘後換第 1 棒打擊時，這個跑者反而該跑
- 打者球數落後時較適合發動盜壘，滿球數時沒有明顯差別
- 對右投跑的成功率較高，對左投要逐人評估
- 第 9 局與延長賽不適用，因為保留效應不成立
- 模型沒有涵蓋的要靠教練自己判斷：對上頂尖阻殺捕手時成功率要下修；跑者速度會影響成功率，但模型用的是聯盟平均；以及比賽當下的戰術意圖（搏大局還是搶一分）

## 延伸分析

### RE24 矩陣

<span data-term="re24">RE24</span> 把 24 種出局數與壘包組合，各自從該狀態算到半局結束的平均得分，顏色越深代表後面還能拿越多分。它是不含打者個人差異與保留效應的基礎門檻，整個模型都以它為基準。2025 年共有 360 場、27,699 個局面樣本。

<figure>
  <img src="/images/projects/cpbl-steal-decision/re24.png" width="1192" height="587" alt="中職 RE24 得分期望值矩陣熱力圖" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2025 球季 RE24 熱力圖：無人在壘、0 出局為 0.452 分，滿壘 0 出局為 2.010 分</figcaption>
</figure>

### 勝率增值矩陣（WE）

<span data-term="win-expectancy">勝率矩陣</span>把局數、攻守方、分差、出局數與壘包合在一起，用四季資料推回進攻方最後贏球的機率，共 1,380 場、106,621 個局面樣本。它是 WPA 版門檻要查的勝率表。

<figure>
  <img src="/images/projects/cpbl-steal-decision/we.png" width="1192" height="1152" alt="中職勝率矩陣熱力圖" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">合併 2023–2026 四季的勝率矩陣，可選局數、攻守方與出局數查看各分差與壘包的勝率</figcaption>
</figure>

### WPA 版損益兩平門檻

越到比賽後段，每一分都越寶貴，所以我們原本只打算用 <span data-term="wpa">WPA</span>（勝率增值）重算第 7、8 局的門檻。做下去發現前面的局數也適合，就把範圍擴大到第 2–8 局。**第 7、8 局的 WPA 版門檻大幅低於 RE 版**：

| 局數      | 分數版（RE）門檻 | 勝率版（WPA）門檻 | 說明               |
| --------- | ---------------- | ----------------- | ------------------ |
| 第 1 局   | 約 61%           | 約 70%            | 勝率版更高，不下修 |
| 第 2–6 局 | 約 55–60%        | 略低於分數版      |                    |
| 第 7 局   | 約 57%           | 約 26%            | 大幅低於分數版     |
| 第 8 局   | 約 60%           | 約 33%            | 大幅低於分數版     |

原因是同一分在晚局的份量更重。領先 1 分時，第 1–6 局的勝率約 68%，第 7 局 78%，第 8 局 85%，所以晚局讓半局在這時結束的代價更高，門檻自然該降。RE 判成「任何棒次都不建議」的跑者，到了晚局的 WPA 門檻下，多數都夠格跑。

比分也會影響要不要跑：分差（領先或落後）在 5–6 分以上時，盜壘嘗試率掉到 3–4%（占樣本 14.2%，2025 年為 13.7%），不過把分差 5 分以上的樣本拿掉之後，門檻中位數只變動 0.06–0.42 個百分點（2023 年最大）。

<figure>
  <img src="/images/projects/cpbl-steal-decision/wpa-innings.png" width="1297" height="564" alt="領先 1 分的勝率：第 1–6 局約 68%、第 7 局 78%、第 8 局 85%；逐局門檻表：第 1 局分數版約 61%、勝率版約 70%，勝率版更高不下修；第 2–6 局分數版約 55–60%、勝率版略低；第 7 局約 57% 對 26%、第 8 局約 60% 對 33%，大幅低於分數版" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">領先 1 分的勝率越到晚局越高，第 7、8 局的勝率版門檻因此大幅低於分數版</figcaption>
</figure>

下圖是各局 WPA 門檻的 95% 信賴區間（藍）與 RE 門檻中位數（橘）。第 2–8 局的 WPA 區間都沒有碰到同局的 RE 門檻，代表方向可信。第 1 局因為分母太小、比值不穩，只能當參考；第 2–3 局的分母也不穩，中位數多半落在自己的信賴區間外，建議第 4 局起再引用。

<figure>
  <img src="/images/projects/cpbl-steal-decision/wpa-ci.png" width="1232" height="1104" alt="四季逐局 WPA 門檻 95% 信賴區間圖" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">2023–2026 各季逐局 WPA 門檻的 95% 信賴區間（藍）與 RE 門檻中位數（橘）</figcaption>
</figure>

## 跨聯盟比較

同一套方法也套用到 KBO 與 MLB（2023–2026 四季）：

| 指標                | CPBL                 | KBO                              | MLB         |
| ------------------- | -------------------- | -------------------------------- | ----------- |
| 門檻中位數（RE）    | 約 58%               | 61%–64%                          | 69%–71%     |
| 逐棒次形狀          | 第 1 棒低，第 4 棒高 | 第 1 棒低，高點在第 4、5 或 8 棒 | 幾乎平坦    |
| 保留效應（第 8 棒） | +3.1～4.1pp          | +3.3～3.9pp                      | +1.8～2.4pp |

以 2025 年為例：

| 2025            | CPBL  | KBO   | MLB   |
| --------------- | ----- | ----- | ----- |
| 實際盜壘成功率  | 67.1% | 73.4% | 77.3% |
| 門檻中位數      | 58.5% | 63.0% | 69.7% |
| 第 8 棒保留效應 | +4.1  | +3.4  | +2.4  |

- **<span data-term="retention-effect">保留效應</span>的形狀三個聯盟一致**：早段為負、第 6 棒起翻正，幾乎都是第 8 棒最嚴重（只有 MLB 2026 年是第 9 棒），幅度因聯盟而異，強度是 CPBL ≈ KBO > MLB
- 門檻的高低隨聯盟的得分環境上升，而且和各聯盟的實際盜壘成功率同方向：模型抓到的是真實的得分環境差異，機制可以帶到其他聯盟
- 「第 4 棒是高點」「前後段二分沒有鑑別力」這兩個結論不是跨聯盟規律，只適用於 CPBL
- MLB 四季合併對左投的成功率（76.7%）也低於對右投（79.4%），方向跟 CPBL 一樣，但差距小很多（2.7 對 8.4 個百分點），而且 2026 年完全沒有差異
- 晚局的 WPA 門檻在 MLB 同樣遠低於 RE：第 6、7、8 局約 48–50%、39–42%、29–36%（RE 版約 70%）
- MLB 2025 年共 12,115 個決策情境，實際盜壘 1,127 次，成功率 77.3%，高於門檻中位數 69.7%（p < 0.001），整體判定為跑對
- MLB 的 RE 版判「任何棒次都不建議」的跑者，換成第 4–8 局的 WPA 門檻後，四季都有 98–100% 至少一局夠格盜壘

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
<figure>
  <img src="/images/projects/cpbl-steal-decision/mlb-segment.png" width="1232" height="1215" alt="MLB 2025 逐棒次損益兩平門檻與分組比較" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">MLB 2025：逐棒次門檻 68.5%–70.8%，幾乎平坦</figcaption>
</figure>
<figure>
  <img src="/images/projects/cpbl-steal-decision/kbo-segment.png" width="1232" height="1215" alt="KBO 2025 逐棒次損益兩平門檻與分組比較" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">KBO 2025：第 1 棒 58.4% 最低，第 8 棒 65.5% 最高</figcaption>
</figure>
</div>

## 成果與貢獻

- **提出並驗證<span data-term="retention-effect">保留效應</span>**：補上傳統 <span data-term="re24">RE24</span> 看不到的盜壘失敗代價，2025 年 CPBL 的門檻因此從 70.2% 修正為 58.5%。這個效應在 CPBL 四季、KBO、MLB 的形狀一致，幾乎都是第 8 棒最嚴重，幅度因聯盟而異，是可以跨聯盟帶走的結論
- **找出各棒次的盜壘門檻**：低點在第 1 棒附近，第 4 棒是純能力的高點。教練不用一個固定數字處理所有棒次
- **釐清打者類型的影響**：單打型打者最適合先偷上二壘，長打與選球能力強的打者則不該輕易冒險
- **晚局改用勝率判斷**：第 7、8 局 WPA 版門檻大幅低於 RE 版（約 26–33% 對 57–60%），過去被 RE 判成「不建議」的跑者，在晚局多數其實值得跑
- **給出具體的名單與數字**：逐隊、逐跑者、逐棒次的判定，以及對左投與右投的成功率差距，可以直接拿來當跑壘決策的參考
- **建立考慮打序的蒙地卡羅模擬**：每位打者用自己的打擊機率，盜壘失敗後一路模擬到下一局，把保留效應放進損益兩平門檻
- **整理成教練看得懂的決策表**：各棒次門檻高低與該看什麼的建議，加上晚局改用勝率判準的提醒
- **留下可重複使用的報告**：三個聯盟、四個球季的互動式報告，加上一筆情境試算工具，任何人都能自己調條件看結果

## 資料來源與驗證

資料全部自行蒐集：

- **CPBL**：官網 2023–2026 四個球季的逐場逐球紀錄
- **KBO**：官網文字轉播（沒有球員 ID 與累積比分，資料可信度較低）
- **MLB**：MLB Stats API 的逐打席紀錄

盜壘不是結構化欄位，是從文字敘述解析出來的。為了確認結果可靠，我們拿真實資料對過：

- 模擬出來的 24 格 <span data-term="re24">RE24</span> 與真實統計相關係數 r = 0.992，加權平均誤差 0.033 分（MLB 為 0.995–0.997，KBO 為 0.981–0.988）
- 盜壘判讀與 CPBL 官方統計逐場逐隊對帳，2025 年成功 508/508、刺殺 242/242 完全相符，四季共 2,760 組（場次，球隊）無一不符
- 模擬次數調整後結論不變，2,000 次已經收斂
- 修正了官方逐球資料中，換投與代打公告列殘留舊出局數的紀錄問題（影響約 3% 資料）

## 研究限制

- **<span data-term="selection-bias">選擇偏誤</span>**：實際盜壘成功率只來自教練與跑者「選擇發動」的那些嘗試。會被派出去跑的多半是腳程快的跑者，時機也比較有利，所以「實際成功率 67–70% 高出門檻 9–16 個百分點」說的是實際有跑的那些划算，不能推論成任何跑者在任何時候跑都有這個成功率。各隊決策品質、符合門檻的跑者名單與左右投比較，用的也是同一批自己選擇的嘗試，同樣受影響
- **實際嘗試樣本少**：實際盜壘嘗試切細後只剩幾十筆，不足以做統計檢定，所以主要結論建立在模擬上
- **資料沒有的變因**：資料裡沒有捕手阻殺能力與跑者個人速度，模型用的是聯盟平均，比賽當下的戰術意圖（搏大局還是搶一分）也無法量化，這些影響只能定性說明，留給教練判斷
- **棒次與打者類型混在一起**：教練不是隨機排棒次，棒次差異有一部分來自排在那一棒的打者本來就不同（見「棒次與打者類型」）
- **跨年與跨聯盟比較**：2023 年為五隊 300 場，2024 年起為六隊 360 場；KBO 資料來自文字轉播，沒有球員 ID 與累積比分，模擬與真實 RE24 的相關係數約 0.98，可信度略低於 CPBL 與 MLB
- **勝率版門檻前幾局不穩**：第 1–3 局的分母小、比值不穩，勝率版門檻建議第 4 局起再引用
- **2026 年牽制新規則**：牽制率下降了，但無法證實成功率因此上升，所以門檻沒有調整
