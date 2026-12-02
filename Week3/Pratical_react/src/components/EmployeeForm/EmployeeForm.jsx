import { useState } from 'react';
import './EmployeeForm.scss';

const INITIAL_FORM_STATE = {
  name: '',
  designation: '',
  email: '',
  department: '',
};

function EmployeeForm({ onAddEmployee }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedData = {
      name: formData.name.trim(),
      designation: formData.designation.trim(),
      email: formData.email.trim(),
      department: formData.department.trim(),
    };

    if (
      !trimmedData.name ||
      !trimmedData.designation ||
      !trimmedData.email ||
      !trimmedData.department
    ) {
      setFormError('Please fill in all fields.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    const isAdded = await onAddEmployee(trimmedData);
    setIsSubmitting(false);

    if (isAdded) {
      setFormData(INITIAL_FORM_STATE);
    }
  }

  return (
    <section className="employee-form" aria-label="Add Employee">
      <h2 className="employee-form__title">Add New Employee</h2>

      <form className="employee-form__form" onSubmit={handleSubmit}>
        <div className="employee-form__grid">
          <div className="employee-form__field">
            <label htmlFor="emp-name">Full Name</label>
            <input
              id="emp-name"
              name="name"
              type="text"
              placeholder="e.g. Aarav Joshi"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="employee-form__field">
            <label htmlFor="emp-designation">Designation</label>
            <input
              id="emp-designation"
              name="designation"
              type="text"
              placeholder="e.g. Software Engineer"
              value={formData.designation}
              onChange={handleChange}
            />
          </div>

          <div className="employee-form__field">
            <label htmlFor="emp-department">Department</label>
            <input
              id="emp-department"
              name="department"
              type="text"
              placeholder="e.g. Engineering"
              value={formData.department}
              onChange={handleChange}
            />
          </div>

          <div className="employee-form__field">
            <label htmlFor="emp-email">Email</label>
            <input
              id="emp-email"
              name="email"
              type="email"
              placeholder="e.g. aarav.joshi@company.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        {formError && (
          <p className="employee-form__error" role="alert">
            {formError}
          </p>
        )}

        <div className="employee-form__actions">
          <button
            type="submit"
            className="employee-form__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Adding...' : 'Add Employee'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EmployeeForm;
