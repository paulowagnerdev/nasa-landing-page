import { useState } from 'react';
import '../styles/fullimgcomponent.css'


const FullImageComponent = ({ imgClicked, orientation }) => {


    if (imgClicked.isClicked == false) {
        return (
            <div className="div-full-img">

            </div>
        )
    }
    return (
        <>
            <div className={`div-full-img ${orientation}`} key={imgClicked.id} >
                <img className={`${orientation}`} src={imgClicked.link} alt={imgClicked.description} key={imgClicked.id} />
            </div>
        </>
    )
};

export default FullImageComponent;

