## How to test it

When splitting R into R1 and R2, the shared attributes must determine the rest of one of the two tables:

R1 ∩ R2 → R1 − R2, or R1 ∩ R2 → R2 − R1

## Example: two ways to split TEACH

<figure>
  <img src="/images/knowledge/lossless-join-decomposition/teach-join.svg" alt="Joining two decompositions of TEACH back: D1 adds two spurious tuples, D3 returns exactly the original" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">The two red rows are spurious; the green result equals the original TEACH</figcaption>
</figure>

- **D1** shares Student, but Student determines neither Instructor nor Course, so Amy's two instructors and two courses get cross-matched into two spurious tuples.
- **D3** shares Instructor, and Instructor → Course holds, so the join returns exactly the original table.
