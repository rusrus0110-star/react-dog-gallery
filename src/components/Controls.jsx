function Controls({ onAdd, onRefresh, onClear, isAdding, isRefreshing }) {
  return (
    <div className="controls">
      <button className="btn btn-primary" onClick={onAdd} disabled={isAdding}>
        {isAdding ? "Adding..." : "Add Dog"}
      </button>

      <button
        className="btn btn-secondary"
        onClick={onRefresh}
        disabled={isRefreshing}
      >
        {isRefreshing ? "Refreshing..." : "Refresh All"}
      </button>

      <button className="btn btn-danger" onClick={onClear}>
        Clear All
      </button>
    </div>
  );
}

export default Controls;
