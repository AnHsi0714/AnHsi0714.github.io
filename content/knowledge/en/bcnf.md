## Example: TEACH

<figure>
  <img src="/images/knowledge/bcnf/teach.svg" alt="Functional dependency diagram of TEACH, where Instructor → Course violates BCNF, decomposed into R1 and R2" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">The red FD2's left-hand side Instructor isn't a superkey; Course is a prime attribute, so the relation is still in 3NF</figcaption>
</figure>

There are three ways to split it into two tables, and every one loses FD1 {Student, Course} → Instructor:

- {Student, Instructor} and {Student, Course}
- {Course, Instructor} and {Course, Student}
- {Instructor, Course} and {Instructor, Student} (above)

Only the third produces no spurious tuples when joined back, giving a <span data-term="lossless-join-decomposition">lossless join</span>. Losing FD1 is the usual price of BCNF; see <span data-term="dependency-preservation">dependency preservation</span>.
