function SearchBar({ search, setSearch }) {
  return (
    <div className="flex justify-center my-5">
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border-2 border-orange-400 p-3 rounded w-[300px] outline-none"
      />
    </div>
  );
}

export default SearchBar;