import '../styles/searchinput.css'

const SearchInput = ({ setSearch, handleSearch }) => {

    const handleInputSearch = (e) => {
        const input = e.target.value;

        if (input.trim().length >= 3) {
            setSearch(input);
        }
    }

    return (
        <div className='div-input-search'>
            <input type="text" placeholder='Search NASA files...' onChange={(e) => handleInputSearch(e)} />
            <button onClick={() => handleSearch()}>Search</button>
        </div>
    )
};

export default SearchInput;