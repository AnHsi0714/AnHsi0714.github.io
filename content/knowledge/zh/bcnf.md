## 例子：TEACH

<figure>
  <img src="/images/knowledge/bcnf/teach.svg" alt="TEACH 的函數相依圖，Instructor → Course 違反 BCNF，分解成 R1 與 R2" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">紅色的 FD2 左邊 Instructor 不是超鍵；Course 是主要屬性，所以仍符合 3NF</figcaption>
</figure>

拆成兩張表有三種方式，每一種都會失去 FD1 {Student, Course} → Instructor：

- {Student, Instructor} 和 {Student, Course}
- {Course, Instructor} 和 {Course, Student}
- {Instructor, Course} 和 {Instructor, Student}（上圖）

只有第三種合併回來時不會產生假資料，具備<span data-term="lossless-join-decomposition">無損合併</span>性質。失去 FD1 就是 BCNF 常見的代價，見<span data-term="dependency-preservation">相依保留</span>。
