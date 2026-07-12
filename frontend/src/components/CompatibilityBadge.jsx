function CompatibilityBadge({ score }) {
  const tone = score >= 90 ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700";

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>Match {score}%</span>;
}

export default CompatibilityBadge;