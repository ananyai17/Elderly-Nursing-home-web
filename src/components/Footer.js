import React from "react";
import "./Footer.css";

function Footer() {
    return ( <
        footer className = "footer" >

        <
        div className = "footer-content" >

        <
        div >
        <
        h2 > Care24 < /h2> <
        p > World Class Care at Home < /p> <
        p > 📞+91 8069048802 < /p> <
        p > ✉support @care24.co.in < /p> <
        /div>

        <
        div >
        <
        h3 > Services < /h3> <
        p > Caregiver < /p> <
        p > Nursing < /p> <
        p > Physiotherapy < /p> <
        /div>

        <
        div >
        <
        h3 > Locations < /h3> <
        p > Mumbai < /p> <
        p > Delhi < /p> <
        p > Bangalore < /p> <
        /div>

        { /* GOOGLE MAP */ } <
        div >
        <
        h3 > Our Location < /h3> <
        iframe title = "map"
        src = "https://www.google.com/maps?q=Mumbai&output=embed"
        width = "250"
        height = "150" >
        < /iframe> <
        /div>

        <
        /div>

        <
        p className = "copy" > ©2026 Care24 Clone < /p>

        <
        /footer>
    );
}

export default Footer;