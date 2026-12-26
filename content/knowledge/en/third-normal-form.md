## Example: EMP_DEPT

<figure>
  <img src="/images/knowledge/third-normal-form/emp-dept.svg" alt="Functional dependency diagram of EMP_DEPT, where Dnumber → Dname, Dmgr_ssn creates a transitive dependency, decomposed into ED1 and ED2" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">The red FD2 has the nonkey attribute Dnumber on its left, making Ssn → Dmgr_ssn transitive</figcaption>
</figure>

Ssn → Dnumber and Dnumber → Dmgr_ssn, so Ssn → Dmgr_ssn is transitive; Ssn → Ename isn't, since nothing sits in between. Splitting FD2 out into ED2 stores each department once.

## Telling 2NF and 3NF problems apart

- The problematic FD's left-hand side is **part of the primary key** → violates 2NF.
- The problematic FD's left-hand side is a **nonkey attribute** → violates 3NF.
- General definition: for every nontrivial FD X → A, X is a superkey or A is a prime attribute.
- In short: every attribute depends on the key (1NF), the whole key (2NF), and nothing but the key (3NF).
