import Header from "../components/Header";
import GridComponent from "../components/GridComponent"
import FullImageComponent from "../components/FullImageComponent";
import EntireViewComponent from "../components/EntireViewComponent";
import { getNasaData } from "../services/nasaApi"
import logo from "../assets/logo.png"
import '../styles/home.css'
import { useState, useEffect } from "react";

const Home = () => {

    const [search, setSearch] = useState("rockets");
    const [imgs, setImgs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingAssets, setLoadingAssets] = useState(false);
    const [imgClicked, setImgClicked] = useState({
        id: 0,
        isClicked: false,
        link: "",
        description: ""
    });
    const [entireView, setEntireView] = useState(false);
    const [orientation, setOrientation] = useState("");



    useEffect(() => {
        setLoadingAssets(true);
        setTimeout(() => {
            setLoadingAssets(false);
        }, 2000);
    }, [])

    useEffect(() => {
        setLoading(true);
        async function searhImg() {
            const response = await getNasaData(search);
            setImg(response);
        }
        searhImg();
    }, []);

    const handleSearch = () => {

        setLoading(true);

        async function searhImg() {
            const imgObj = await getNasaData(search);
            setImg(imgObj);

        }

        searhImg();
    }

    const setImg = (img) => {
        setImgs(img);
        setLoading(false);
    }


    if (loadingAssets) {
        return (
            <div className="home-container-loading">
                <div className="home-container-loading-img">
                    <img src={logo} alt="Logo nasa" />
                </div>
            </div>
        )
    }

    return (
        <>
            <div className="home-container">

                <>
                    <div className="div-left-container background-texture">
                        <Header setSearch={setSearch} handleSearch={handleSearch} />
                        <GridComponent imgs={imgs} loading={loading} setImgClicked={setImgClicked} setOrientation={setOrientation} />
                    </div>
                    <div className="div-right-container background-texture">
                        <FullImageComponent imgClicked={imgClicked} orientation={orientation} setEntireView={setEntireView} />
                    </div>
                </>

                {
                    entireView ?
                        <>
                            <EntireViewComponent setEntireView={setEntireView} imgClicked={imgClicked} orientation={orientation}/>
                        </>
                        :
                        null
                }

            </div >
        </>
    )
};

export default Home;