export default function Icon({ name, size = 24, className = '' }) {
  const url = `url(/icons/${name}.svg)`;
  return (
    <span
      className={`icon ${className}`}
      style={{ width: size, height: size, WebkitMaskImage: url, maskImage: url }}
    />
  );
}
