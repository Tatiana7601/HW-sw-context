import React, {useContext} from 'react';
import Navigation from "./Navigation.jsx";
import {characters} from "../utils/characters.js";
import {HeroContext} from "../utils/useContext.js";

const Header = () => {
    const{hero}=useContext(HeroContext);
    return (
        <header>
            <Navigation/>
            <h1>
                {characters[hero].name}
            </h1>
        </header>
    );
};

export default Header;