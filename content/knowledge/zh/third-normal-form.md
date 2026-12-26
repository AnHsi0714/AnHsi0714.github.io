## 例子：EMP_DEPT

<figure>
  <img src="/images/knowledge/third-normal-form/emp-dept.svg" alt="EMP_DEPT 的函數相依圖，Dnumber → Dname, Dmgr_ssn 造成遞移相依，分解成 ED1 與 ED2" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">紅色的 FD2 左邊是非鍵屬性 Dnumber，讓 Ssn → Dmgr_ssn 變成遞移相依</figcaption>
</figure>

Ssn → Dnumber、Dnumber → Dmgr_ssn，所以 Ssn → Dmgr_ssn 是遞移相依；Ssn → Ename 則不是，中間沒有別的屬性。把 FD2 拆成 ED2，部門資料就只存一次。

## 2NF 和 3NF 的問題怎麼分

- 有問題的 FD 左邊是**主鍵的一部分** → 違反 2NF。
- 有問題的 FD 左邊是**非鍵屬性** → 違反 3NF。
- 一般定義：每個非平凡的 FD X → A，X 是超鍵，或 A 是主要屬性。
- 口訣：每個屬性都要相依於鍵（1NF）、整個鍵（2NF），而且只相依於鍵（3NF）。
