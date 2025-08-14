import SearchInput from './SearchInput';
import '../styles/header.css'
import logo from "../assets/logo.png"

const Header = ({ setSearch, handleSearch }) => {
    return (
        <header>
            <div className="div-logo">
                <img src={logo} id='logo' alt="logo nasa" />
                <div className='div-text-logo'>
                    <span className='strait-regular '>
                        Image and Video Library
                    </span>
                </div>
            </div>

            <SearchInput setSearch={setSearch} handleSearch={handleSearch} />

        </header>
    )
};

export default Header;