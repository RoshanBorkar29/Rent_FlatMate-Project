function FilterPanel() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <option>All Locations</option>
        <option>Bengaluru</option>
        <option>Mumbai</option>
        <option>Hyderabad</option>
      </select>
      <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <option>All Budgets</option>
        <option>Under ₹15,000</option>
        <option>₹15,000 - ₹25,000</option>
        <option>Above ₹25,000</option>
      </select>
      <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <option>Compatibility</option>
        <option>90%+</option>
        <option>80%+</option>
        <option>70%+</option>
      </select>
    </div>
  );
}

export default FilterPanel;