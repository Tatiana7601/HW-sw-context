import './App.css'
import Header from "./components/Header.jsx";
import MainBlock from "./components/MainBlock.jsx";
import Footer from "./components/Footer.jsx";
import {useState} from "react";
import {HeroContext} from "./utils/useContext.js";

function App() {
    const [hero, setHero] = useState("luke");

    return (
        <>
            <HeroContext value={
                {hero, setHero}
            }>
                <Header/>
                <MainBlock/>
            </HeroContext>
            <Footer/>
        </>
    )
}

export default App
