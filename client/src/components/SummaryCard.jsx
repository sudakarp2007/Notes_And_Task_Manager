const SummaryCard = ({ label, value, accent = "" }) => {
  return (
    <div className={`summary-card ${accent}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
};

export default SummaryCard;
