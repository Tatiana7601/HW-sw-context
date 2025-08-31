
import {characters} from "../utils/characters.js";
import { useEffect, useState} from "react";
import {useParams} from "react-router";
import {period} from "../utils/constants.js";


const AboutMe = () => {
    const [hero, setHero] = useState({});
    const {heroId} = useParams();

    useEffect(() => {
        const heroStorage = JSON.parse(localStorage.getItem(heroId));
        if (heroStorage && (Date.now() - heroStorage.time) < period) {
            setHero(heroStorage.payload)
        } else {
            fetch(characters[heroId].url)
                .then(response => response.json())
                .then(data => {
                    setHero(data);
                    const info = {
                        payload: data,
                        time: Date.now()
                    };
                    localStorage.setItem(heroId, JSON.stringify(info));
                })
        }

    }, [])

    return (
        <div style={{textAlign: 'center'}}>
            <p>Name:{hero.name}</p>
            <p>Birth Year:{hero.birth_year}</p>
            <p>Homeworld:{hero.homeworld}</p>
            <p>Gender:{hero.gender}</p>
            <p>Height:{hero.height} сm</p>
            <p>Weight:{hero.mass} kg</p>
            <p>Hair:{hero.hair_color}</p>
            <p>Eye:{hero.eye_color}</p>
        </div>
    );
};

export default AboutMe;