const SearchBar = ({ value, onChange, placeholder }) => {
  return (
    <label className="search-field" aria-label={placeholder}>
      <span className="search-icon">⌕</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
};

export default SearchBar;
