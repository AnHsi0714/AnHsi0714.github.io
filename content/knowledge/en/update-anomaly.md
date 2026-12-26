## Example: employees and departments in one table

<figure>
  <img src="/images/knowledge/update-anomaly/emp-dept.svg" alt="In EMP_DEPT, the Research department's name and manager repeat on every employee row" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">Yellow cells: the same department name and manager stored once per employee</figcaption>
</figure>

- **Insertion anomaly**: a new department with no employees can't be added on its own.
- **Deletion anomaly**: deleting Dan also wipes out the Admin department's information.
- **Modification anomaly**: when Research changes manager, three rows must change, and missing one leaves the data inconsistent.

Moving department data into its own table (see <span data-term="third-normal-form">3NF</span>) stores each department once, and all three problems go away.
