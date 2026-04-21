const FILTERS = ["ALL", "TODO", "IN_PROGRESS", "DONE"];

function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-bar">
      {/* 🔖 React Concept — List Rendering
          .map() renders a component for each item.
          key prop is required — helps React identify
          which items changed, added, or removed. */}
      {FILTERS.map((filter) => (
        <button
          key={filter}
          className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter === "IN_PROGRESS" ? "In Progress" : 
           filter.charAt(0) + filter.slice(1).toLowerCase()}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;