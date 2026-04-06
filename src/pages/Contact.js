import React from "react";
import "./Contact.css";

function Contact() {
    return ( <
        div className = "contact" >

        <
        h1 > Contact Us < /h1>

        <
        form >
        <
        input placeholder = "Name"
        required / >
        <
        input placeholder = "Phone"
        required / >
        <
        input placeholder = "Email"
        required / >
        <
        input placeholder = "Disease / Requirement" / >

        <
        button > Submit < /button> <
        /form>

        <
        /div>
    );
}

export default Contact;