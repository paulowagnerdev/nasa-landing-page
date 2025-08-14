import '../styles/fullimgcomponent.css'
import logo from "../assets/logo.png"

const FullImageComponent = ({ imgClicked }) => {
    if (imgClicked.isClicked == false) {
        return (
            <div className="div-full-img">
                <img src={logo} alt="logo" />
            </div>
        )
    }
    return (
        <div className="div-full-img">
            <img src={imgClicked.link} alt={imgClicked.description} />
        </div>
    )
};

export default FullImageComponent;