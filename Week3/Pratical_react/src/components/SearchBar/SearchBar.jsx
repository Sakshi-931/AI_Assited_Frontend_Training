import './SearchBar.scss';

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="employee-search" className="search-bar__label">
        Search Employees
      </label>
      <input
        id="employee-search"
        type="text"
        className="search-bar__input"
        placeholder="Search by name, employee ID, or designation..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
