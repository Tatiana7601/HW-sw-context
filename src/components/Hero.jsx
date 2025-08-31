import React, {useContext} from 'react';
import {characters} from "../utils/characters.js";
import {HeroContext} from "../utils/useContext.js";

const Hero = () => {
    const{hero}=useContext(HeroContext);
    console.log("Hero in Hero.jsx:", hero);

    return (
        <section className="float-start w-25">
            <img className="w-100" src={characters[hero].img} alt="hero"/>
        </section>
    );
};

export default Hero;