import Header from "../components/Header";
import GridComponent from "../components/GridComponent"
import FullImageComponent from "../components/FullImageComponent";
import { getNasaData } from "../services/nasaApi"
import '../styles/home.css'
import { useState, useEffect } from "react";

const Home = () => {

    const [search, setSearch] = useState("News");
    const [imgs, setImgs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [imgClicked, setImgClicked] = useState({
        isClicked: false,
        link: "",
        description: ""
    });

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


    return (
        <>
            <div className="home-container">
                <div className="div-left-container background-texture">
                    <Header setSearch={setSearch} handleSearch={handleSearch} />
                    <GridComponent imgs={imgs} loading={loading} setImgClicked={setImgClicked} />
                </div>
                <div className="div-right-container background-texture">
                    <FullImageComponent imgClicked={imgClicked} />
                </div>
            </div>
        </>
    )
};

export default Home;