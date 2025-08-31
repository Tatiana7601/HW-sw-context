import React, {useContext} from 'react';
import {Link} from "react-router";
import {HeroContext} from "../utils/useContext.js";

const NavItem = ({item}) => {
    const {hero} =useContext(HeroContext);
    return (
        <Link to={`${item.route}/${hero}`}
              className="nav-item btn btn-danger mx-1">{item.title}</Link>
    );
};

export default NavItem;