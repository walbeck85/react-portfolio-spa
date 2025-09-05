export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <input
        type="search"
        placeholder="Search Projects"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search projects"
      />
    </div>
  );
}