export default function Loader({ label = 'Loading' }) {
  return (
    <div className="loader-wrap" role="status" aria-label={label}>
      <div className="loader" />
      <span className="loader-text">{label}…</span>
    </div>
  );
}
