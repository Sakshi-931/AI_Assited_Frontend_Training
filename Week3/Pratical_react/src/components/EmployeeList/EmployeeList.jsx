import EmployeeCard from '../EmployeeCard/EmployeeCard.jsx';
import './EmployeeList.scss';

function EmployeeList({
  employees,
  hasActiveEmployees,
  selectedEmployeeId,
  onSelectEmployee,
  onDeleteEmployee,
}) {
  return (
    <section className="employee-list" aria-label="Employee List">
      <div className="employee-list__header">
        <h2 className="employee-list__title">Employee List</h2>
        <span className="employee-list__count">
          {employees.length} {employees.length === 1 ? 'employee' : 'employees'}
        </span>
      </div>

      {!hasActiveEmployees ? (
        <p className="employee-list__empty">
          All employees have been soft-deleted.
        </p>
      ) : employees.length === 0 ? (
        <p className="employee-list__empty">
          No employees found. Try adjusting your search.
        </p>
      ) : (
        <div className="employee-list__items">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              isSelected={employee.id === selectedEmployeeId}
              onSelect={onSelectEmployee}
              onDelete={onDeleteEmployee}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default EmployeeList;
