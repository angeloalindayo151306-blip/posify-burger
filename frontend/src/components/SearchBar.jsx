import Icon from './Icon.jsx';

export default function SearchBar({ value, onChange, autoFocus }) {
  return (
    <label className="searchbar glass">
      <Icon name="search" size={20} />
      <input
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search burgers, combos, sides, shakes..."
        enterKeyHint="search"
      />
      {value && (
        <button type="button" className="search-clear" aria-label="Clear search" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </label>
  );
}
