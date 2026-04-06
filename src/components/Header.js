import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
    return ( <
        header >

        { /* HELPLINE */ } <
        div className = "top-bar" > 📞Helpline: +91 8069048802 | Emergency Support Available 24 / 7 <
        /div>

        { /* NAVBAR */ } <
        nav className = "navbar" >
        <
        h2 className = "logo" > Care24 < /h2>

        <
        div className = "nav-links" >
        <
        Link to = "/" > Home < /Link> <
        Link to = "/about" > About < /Link> <
        Link to = "/contact" > Contact < /Link> <
        Link to = "/helpline" > Helpline < /Link> <
        Link to = "/blog" > Blog < /Link> <
        Link to = "/book"
        className = "book-btn" > Book Now < /Link> <
        /div> <
        /nav>

        <
        /header>
    );
}

export default Header;