import './SelectedEmployee.scss';

function SelectedEmployee({ employee }) {
  return (
    <section className="selected-employee" aria-label="Selected Employee">
      <h2 className="selected-employee__title">Selected Employee</h2>

      {!employee ? (
        <p className="selected-employee__empty">
          No employee selected. Click an employee card above to view full details.
        </p>
      ) : (
        <dl className="selected-employee__details">
          <div className="selected-employee__row">
            <dt>Name</dt>
            <dd>{employee.name}</dd>
          </div>
          <div className="selected-employee__row">
            <dt>Employee ID</dt>
            <dd>{employee.id}</dd>
          </div>
          <div className="selected-employee__row">
            <dt>Designation</dt>
            <dd>{employee.designation}</dd>
          </div>
          <div className="selected-employee__row">
            <dt>Email</dt>
            <dd>{employee.email}</dd>
          </div>
          <div className="selected-employee__row">
            <dt>Department</dt>
            <dd>{employee.department}</dd>
          </div>
        </dl>
      )}
    </section>
  );
}

export default SelectedEmployee;
