const Search = ({ search, setSearch }) => {
    return (
        <div>
            Filter shown by: <input value={search} onChange={event => setSearch(event.target.value)} />
        </div>
    )
}

export default Search