import x from '../assets/x.svg'
import '../styles/entireview.css'

const EntireViewComponent = ({ setEntireView, imgClicked, orientation }) => {
    return (
        <div className="div-entire-view-background">
            <div className='div-entire-view'>
                <img src={x} alt="x" id='icon-close-entire-view' onClick={() => setEntireView(false)} />
                <div className={`div-entire-view-img ${`entire-`+orientation}`} key={imgClicked.id}>
                    <img className={`${`entire-`+orientation}`} src={imgClicked.link} alt={imgClicked.description} key={imgClicked.id}/>
                </div>
            </div>
        </div>
    )
};

export default EntireViewComponent;