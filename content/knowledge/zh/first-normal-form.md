## 多值屬性

<figure>
  <img src="/images/knowledge/first-normal-form/multivalued.svg" alt="DEPARTMENT 的 Dlocations 一格存多個地點，拆成 DEPARTMENT 與 DEPT_LOCATIONS 兩張表" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">紅色格子違反 1NF；拆成兩張表後每格只有一個值</figcaption>
</figure>

處理多值屬性有三種方式：

- **拆到另一張表**（上圖，最推薦）：多值屬性連同主鍵另開一張表。
- **擴大主鍵**：每個地點各存一列，但部門名稱、主管會重複。
- **拆成多個欄位**：已知最多幾個值時，拆成 Location1、Location2…，但會有大量 NULL、值的順序失去意義，查詢也比較麻煩。

## 巢狀關聯

<figure>
  <img src="/images/knowledge/first-normal-form/nested.svg" alt="EMP_PROJ 的巢狀屬性 PROJS 拆成 EMP_PROJ1 與 EMP_PROJ2" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">巢狀的部分拆成新表，並帶上原本的主鍵 Ssn</figcaption>
</figure>
