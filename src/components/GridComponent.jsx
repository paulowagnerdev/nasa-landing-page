import '../styles/grid.css'
import logo2 from "../assets/logo2.svg"

const GridComponent = ({ imgs, loading, setImgClicked, setOrientation }) => {

    const setImg = (id, link, description) => {

        const img = new Image();
        img.src = link;

        img.onload = () => {

            if (img.naturalWidth > img.naturalHeight) {
                setOrientation("landscape");
            }

            if (img.naturalHeight > img.naturalWidth) {
                setOrientation("portrait");
            }

        }

        setImgClicked({
            id: id,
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
                    imgs.length == 0 ?

                        <div className="div-text-found">
                            <p className='text-not-found'>Image not found...</p>
                        </div>

                        :
                        imgs.map((img) => (
                            <div className="div-container-img" key={img.id}>
                                <span className='strait-regular'>{img.id}</span>
                                <div className='div-img-grid'  >
                                    <img src={img.link} alt={img.description} onClick={() => setImg(img.id, img.link, img.description)} />
                                </div>
                            </div>
                        ))
                }

            </div>
        </>
    )
};

export default GridComponent;