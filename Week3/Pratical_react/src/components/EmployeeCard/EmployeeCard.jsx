import './EmployeeCard.scss';

function EmployeeCard({ employee, isSelected, onSelect, onDelete }) {
  function handleDeleteClick(event) {
    event.stopPropagation();
    onDelete(employee.id);
  }

  return (
    <article
      className={`employee-card ${isSelected ? 'employee-card--selected' : ''}`}
      onClick={() => onSelect(employee.id)}
    >
      <div className="employee-card__header">
        <div>
          <h3 className="employee-card__name">{employee.name}</h3>
          <p className="employee-card__designation">{employee.designation}</p>
        </div>
        <span className="employee-card__id">{employee.id}</span>
      </div>

      <dl className="employee-card__meta">
        <div className="employee-card__meta-row">
          <dt>Department</dt>
          <dd>{employee.department}</dd>
        </div>
        <div className="employee-card__meta-row">
          <dt>Email</dt>
          <dd>{employee.email}</dd>
        </div>
      </dl>

      <div className="employee-card__actions">
        <button
          type="button"
          className="employee-card__delete-btn"
          onClick={handleDeleteClick}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default EmployeeCard;
