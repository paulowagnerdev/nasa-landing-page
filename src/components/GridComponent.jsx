import '../styles/grid.css'
import logo2 from "../assets/logo2.svg"

const GridComponent = ({ imgs, loading, setImgClicked }) => {

    const setImg = (link, description) => {
        setImgClicked({
            isClicked: true,
            link: link,
            description: description
        })
    }

    if (loading) {

        return (
            <div className="div-loading">
                <div className="loading">
                    <img src={logo2} alt="loading logo nasa" />
                </div>
            </div>
        )
    }
    return (
        <>
            <div className="div-grid-component">
                {
                    imgs.map((img) => (
                        <div className="div-container-img" key={img.id}>
                            <span className='strait-regular'>{img.id}</span>
                            <div className='div-img-grid'>
                                <img src={img.link} alt={img.description} onClick={() => setImg(img.link, img.description)} />
                            </div>
                        </div>
                    ))
                }

            </div>
        </>
    )
};

export default GridComponent;