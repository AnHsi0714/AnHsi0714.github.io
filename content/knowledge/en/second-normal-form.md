## Example: EMP_PROJ

<figure>
  <img src="/images/knowledge/second-normal-form/emp-proj.svg" alt="Functional dependency diagram of EMP_PROJ, where FD2 and FD3 are partial dependencies, decomposed into EP1, EP2 and EP3" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">Underlined: the primary key {Ssn, Pnumber}; the red FD2 and FD3 use only part of it</figcaption>
</figure>

- **FD1** {Ssn, Pnumber} → Hours: needs both attributes, a full dependency, so it's fine.
- **FD2** Ssn → Ename and **FD3** Pnumber → Pname, Plocation: use only part of the key, violating 2NF.

Each partial dependency is moved out together with the part of the key it depends on, giving EP1, EP2, and EP3.
