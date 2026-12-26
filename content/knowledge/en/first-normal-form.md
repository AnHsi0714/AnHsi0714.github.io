## Multivalued attributes

<figure>
  <img src="/images/knowledge/first-normal-form/multivalued.svg" alt="DEPARTMENT stores several locations in one Dlocations cell, split into DEPARTMENT and DEPT_LOCATIONS" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">Red cells violate 1NF; after splitting into two tables, each cell holds one value</figcaption>
</figure>

There are three ways to handle a multivalued attribute:

- **Move it to another table** (above, recommended): put the multivalued attribute in its own table along with the primary key.
- **Expand the key**: store one row per location, but the department name and manager repeat.
- **Split into several columns**: if the maximum is known, use Location1, Location2…, at the cost of many NULLs, losing any meaning in the values' order, and harder queries.

## Nested relations

<figure>
  <img src="/images/knowledge/first-normal-form/nested.svg" alt="The nested PROJS attribute of EMP_PROJ split into EMP_PROJ1 and EMP_PROJ2" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">The nested part becomes a new table that carries the original primary key Ssn</figcaption>
</figure>
