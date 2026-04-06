import React from "react";
import "./About.css";

function About() {
    return ( <
        div className = "about" >

        <
        h1 > About Care24 < /h1>

        <
        p >
        Care24 provides professional home healthcare services across India. <
        /p>

        { /* FOUNDERS */ } <
        div className = "team" >

        <
        div className = "member" >
        <
        img src = "https://randomuser.me/api/portraits/women/44.jpg" / >
        <
        h3 > Garima Tripathi < /h3> <
        p > Co - Founder < /p> <
        /div>

        <
        div className = "member" >
        <
        img src = "https://randomuser.me/api/portraits/men/32.jpg" / >
        <
        h3 > Vipin Pathak < /h3> <
        p > Founder & CEO < /p> <
        /div>

        <
        /div>

        { /* STAFF */ } <
        h2 > Our Care Team < /h2>

        <
        div className = "team" >
        <
        div className = "member" >
        <
        img src = "https://randomuser.me/api/portraits/women/65.jpg" / >
        <
        p > Nurse Specialist < /p> <
        /div>

        <
        div className = "member" >
        <
        img src = "https://randomuser.me/api/portraits/men/45.jpg" / >
        <
        p > Physiotherapist < /p> <
        /div> <
        /div>

        <
        /div>
    );
}

export default About;