import { useEffect, useState } from 'react';
import EmployeeForm from './components/EmployeeForm/EmployeeForm.jsx';
import SearchBar from './components/SearchBar/SearchBar.jsx';
import EmployeeList from './components/EmployeeList/EmployeeList.jsx';
import SelectedEmployee from './components/SelectedEmployee/SelectedEmployee.jsx';

const API_URL = 'http://localhost:3001/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Failed to fetch employees (${response.status})`);
        }

        const data = await response.json();
        setEmployees(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            'Could not load employees. Make sure json-server is running on http://localhost:3001 (npm run server).'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchEmployees();

    return () => controller.abort();
  }, []);

  async function handleAddEmployee(newEmployee) {
    try {
      setError(null);

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newEmployee,
          isDeleted: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to add employee (${response.status})`);
      }

      const createdEmployee = await response.json();
      setEmployees((prevEmployees) => [...prevEmployees, createdEmployee]);
      return true;
    } catch {
      setError(
        'Could not add employee record. Make sure json-server is running on http://localhost:3001.'
      );
      return false;
    }
  }

  async function handleSoftDelete(employeeId) {
    try {
      setError(null);

      const response = await fetch(`${API_URL}/${employeeId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isDeleted: true }),
      });

      if (!response.ok) {
        throw new Error(`Failed to soft-delete employee (${response.status})`);
      }

      const updatedEmployee = await response.json();

      setEmployees((prevEmployees) =>
        prevEmployees.map((employee) =>
          employee.id === employeeId ? updatedEmployee : employee
        )
      );

      if (selectedEmployeeId === employeeId) {
        setSelectedEmployeeId(null);
      }
    } catch {
      setError(
        'Could not update employee record. Make sure json-server is running on http://localhost:3001.'
      );
    }
  }

  const activeEmployees = employees.filter((employee) => !employee.isDeleted);
  const deletedEmployees = employees.filter((employee) => employee.isDeleted);

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredEmployees = activeEmployees.filter((employee) => {
    if (!normalizedQuery) {
      return true;
    }

    return (
      employee.name.toLowerCase().includes(normalizedQuery) ||
      employee.id.toLowerCase().includes(normalizedQuery) ||
      employee.designation.toLowerCase().includes(normalizedQuery)
    );
  });

  const selectedEmployee =
    activeEmployees.find((employee) => employee.id === selectedEmployeeId) ||
    null;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Employee Management</h1>
        <p className="app__subtitle">
          Browse employees, search records, and manage active staff.
        </p>
      </header>

      <main className="app__content">
        {error && (
          <p className="app__status app__status--error" role="alert">
            {error}
          </p>
        )}

        {isLoading ? (
          <p className="app__status">Loading employees...</p>
        ) : (
          <>
            <EmployeeForm onAddEmployee={handleAddEmployee} />

            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            <EmployeeList
              employees={filteredEmployees}
              hasActiveEmployees={activeEmployees.length > 0}
              selectedEmployeeId={selectedEmployeeId}
              onSelectEmployee={setSelectedEmployeeId}
              onDeleteEmployee={handleSoftDelete}
            />

            {deletedEmployees.length > 0 && (
              <p className="app__deleted-note">
                Soft-deleted employees (persisted in <code>db.json</code> with{' '}
                <code>isDeleted: true</code>):{' '}
                {deletedEmployees.map((employee) => employee.name).join(', ')}
              </p>
            )}

            <SelectedEmployee employee={selectedEmployee} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
