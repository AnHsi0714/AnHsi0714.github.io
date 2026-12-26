## 例子：EMP_PROJ

<figure>
  <img src="/images/knowledge/second-normal-form/emp-proj.svg" alt="EMP_PROJ 的函數相依圖，FD2 與 FD3 是部分相依，分解成 EP1、EP2、EP3" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">底線是主鍵 {Ssn, Pnumber}；紅色的 FD2、FD3 只用到主鍵的一部分</figcaption>
</figure>

- **FD1** {Ssn, Pnumber} → Hours：兩個屬性都要，是完全相依，沒問題。
- **FD2** Ssn → Ename、**FD3** Pnumber → Pname, Plocation：只用到主鍵的一部分，違反 2NF。

處理方式是每個部分相依各自拉出去，帶著它相依的那部分主鍵，變成 EP1、EP2、EP3。
