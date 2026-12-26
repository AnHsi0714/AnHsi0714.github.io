## 例子：員工和部門放在同一張表

<figure>
  <img src="/images/knowledge/update-anomaly/emp-dept.svg" alt="EMP_DEPT 表中，Research 部門的名稱與主管在每位員工的資料列重複出現" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">黃色格子：同一個部門的名稱和主管，每位員工都存一次</figcaption>
</figure>

- **新增異常**：還沒有員工的新部門，沒辦法單獨新增。
- **刪除異常**：刪掉 Dan，Admin 部門的資訊也跟著消失。
- **修改異常**：Research 換主管，要改三列，漏改一列就不一致。

把部門資料拆到另一張表（見 <span data-term="third-normal-form">3NF</span>），每個部門只存一次，這三個問題就一起消失。
