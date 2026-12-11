const icons = {
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  spark: "M10 5l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM18 3v6M15 6h6",
  layers: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  bell: "M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4",
  sliders: "M3 7h10M17 7h4M15 5v4M3 17h4M11 17h10M9 15v4",
};

function FeatureCard({ icon, title, text }) {
  return (
    <article className="card">
      <div className="card-icon">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={icons[icon]} />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default FeatureCard;
