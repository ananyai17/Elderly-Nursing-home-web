import React, { useState } from "react";
import "./Home.css";

function Home() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        city: "",
        service: ""
    });

    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value });
    };

    const handleBookNow = () => {
        setShowModal(true);
        document.body.style.overflow = "hidden"; // Prevent background scrolling
    };

    const closeModal = () => {
        setShowModal(false);
        document.body.style.overflow = "unset";
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        alert("✅ Booking submitted successfully! We will contact you within 30 minutes.");
        setFormData({ name: "", phone: "", city: "", service: "" });
        setIsSubmitting(false);
        closeModal();
    };

    const services = [
        { id: "elderly", name: "Elderly Care", icon: "👵" },
        { id: "nursing", name: "Home Nursing", icon: "🏥" },
        { id: "physio", name: "Physiotherapy", icon: "🦵" },
        { id: "doctor", name: "Doctor Consultation", icon: "👨‍⚕️" },
        { id: "emergency", name: "Emergency Care", icon: "🚑" }
    ];

    return ( <
        div className = "home" > { /* NAVIGATION */ } <
        nav className = "navbar" >
        <
        div className = "nav-container" >
        <
        div className = "logo" >
        <
        span className = "logo-icon" > 🏥 < /span> <
        span className = "logo-text" >
        ElderlyCare < span className = "highlight" > 24 < /span> <
        /span> <
        /div> <
        div className = "nav-links" >
        <
        a href = "#home" > Home < /a> <
        a href = "#services" > Services < /a> <
        a href = "#about" > About < /a> <
        a href = "#testimonials" > Testimonials < /a> <
        a href = "#contact" > Contact < /a> <
        /div> <
        div className = "nav-cta" >
        <
        a href = "tel:+911800123456"
        className = "phone-number" > 📞1800 - 123 - 456 <
        /a> <
        button className = "nav-btn"
        onClick = { handleBookNow } >
        Book Now <
        /button> <
        /div> <
        /div> <
        /nav>

        { /* HERO SECTION */ } <
        section className = "hero"
        id = "home" >
        <
        div className = "hero-overlay" > < /div> <
        div className = "hero-content" >
        <
        div className = "hero-badge" > 🏆India 's Most Trusted Home Healthcare</div> <
        h1 >
        Compassionate Elderly Care < br / >
        <
        span className = "gradient-text" > At Your Doorstep < /span> <
        /h1> <
        p >
        Professional nursing care, elderly support, and medical assistance in the comfort of your home.Serving Mumbai & Delhi with 24 / 7 dedicated care. <
        /p> <
        div className = "hero-buttons" >
        <
        button className = "primary-btn"
        onClick = { handleBookNow } >
        <
        span > 📞 < /span> Request Free Consultation <
        /button> <
        button className = "secondary-btn" >
        <
        span > ▶ < /span> Watch How It Works <
        /button> <
        /div> <
        div className = "hero-stats" >
        <
        div className = "stat" > < h3 > 10, 000 + < /h3><p>Families Served</p > < /div> <
        div className = "stat" > < h3 > 500 + < /h3><p>Expert Caregivers</p > < /div> <
        div className = "stat" > < h3 > 24 / 7 < /h3><p>Medical Support</p > < /div> <
        div className = "stat" > < h3 > 4.9★ < /h3><p>Customer Rating</p > < /div> <
        /div> <
        /div> <
        div className = "hero-image" >
        <
        img src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
        alt = "Elderly Care" /
        >
        <
        div className = "floating-card card-1" >
        <
        span className = "icon" > ✓ < /span> <
        span > Verified Caregivers < /span> <
        /div> <
        div className = "floating-card card-2" >
        <
        span className = "icon" > 🕐 < /span> <
        span > 24 / 7 Available < /span> <
        /div> <
        /div> <
        /section>

        { /* TRUST BADGES */ } <
        section className = "trust-section" >
        <
        p > Trusted by Leading Organizations < /p> <
        div className = "trust-logos" >
        <
        div className = "trust-item" > ⭐4.9 Google Reviews < /div> <
        div className = "trust-item" > 🏅NABH Certified < /div> <
        div className = "trust-item" > 🛡️ISO 9001: 2015 < /div> <
        div className = "trust-item" > 💼15 + Years Experience < /div> <
        /div> <
        /section>

        { /* SERVICES SECTION */ } <
        section className = "services"
        id = "services" >
        <
        div className = "section-header" >
        <
        span className = "section-tag" > Our Services < /span> <
        h2 > Comprehensive Healthcare Solutions < /h2> <
        p > We provide a wide range of medical and non - medical services tailored to your needs < /p> <
        /div> <
        div className = "services-grid" >
        <
        div className = "service-card featured" >
        <
        div className = "service-icon" > 👨‍⚕️ < /div> <
        h3 > Doctor Consultation < /h3> <
        p > Expert physicians available
        for home visits and teleconsultation < /p> <
        button className = "service-btn" > Learn More→ < /button> <
        /div> <
        div className = "service-card" >
        <
        div className = "service-icon" > 👵 < /div> <
        h3 > Elderly Care < /h3> <
        p > Compassionate companionship and daily living assistance < /p> <
        button className = "service-btn" > Learn More→ < /button> <
        /div> <
        div className = "service-card" >
        <
        div className = "service-icon" > 🏥 < /div> <
        h3 > Home Nursing < /h3> <
        p > Professional nursing care by certified nurses < /p> <
        button className = "service-btn" > Learn More→ < /button> <
        /div> <
        div className = "service-card" >
        <
        div className = "service-icon" > 🦵 < /div> <
        h3 > Physiotherapy < /h3> <
        p > Rehabilitation and mobility improvement at home < /p> <
        button className = "service-btn" > Learn More→ < /button> <
        /div> <
        /div> <
        /section>

        { /* WHY CHOOSE US */ } <
        section className = "why-choose"
        id = "about" >
        <
        div className = "why-container" >
        <
        div className = "why-image" >
        <
        img src = "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800"
        alt = "Why Choose Us" / >
        <
        div className = "experience-badge" >
        <
        span className = "years" > 15 + < /span> <
        span className = "text" > Years of < br / > Excellence < /span> <
        /div> <
        /div> <
        div className = "why-content" >
        <
        span className = "section-tag" > Why Choose Us < /span> <
        h2 > Healthcare You Can Trust < /h2> <
        p > We combine medical expertise with genuine compassion to deliver exceptional care. < /p> <
        div className = "features-list" >
        <
        div className = "feature-item" >
        <
        div className = "feature-icon" > ✓ < /div> <
        div > < h4 > Rigorous Background Checks < /h4><p>Every caregiver verified</p > < /div> <
        /div> <
        div className = "feature-item" >
        <
        div className = "feature-icon" > ✓ < /div> <
        div > < h4 > Personalized Care Plans < /h4><p>Custom plans for every need</p > < /div> <
        /div> <
        div className = "feature-item" >
        <
        div className = "feature-icon" > ✓ < /div> <
        div > < h4 > Affordable Pricing < /h4><p>Transparent, budget-friendly</p > < /div> <
        /div> <
        /div> <
        button className = "primary-btn"
        onClick = { handleBookNow } > Schedule Free Assessment < /button> <
        /div> <
        /div> <
        /section>

        { /* TESTIMONIALS */ } <
        section className = "testimonials"
        id = "testimonials" >
        <
        div className = "section-header" >
        <
        span className = "section-tag" > Testimonials < /span> <
        h2 > What Families Say < /h2> <
        /div> <
        div className = "testimonials-grid" >
        <
        div className = "testimonial-card" >
        <
        div className = "rating" > ★★★★★ < /div> <
        p > "ElderlyCare24 has been a blessing. The nurse is professional and caring!" < /p> <
        div className = "testimonial-author" >
        <
        img src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
        alt = "Client" / >
        <
        div > < h4 > Priya Sharma < /h4><span>Mumbai</span > < /div> <
        /div> <
        /div> <
        div className = "testimonial-card" >
        <
        div className = "rating" > ★★★★★ < /div> <
        p > "The physiotherapy service helped my mother recover quickly. Thank you!" < /p> <
        div className = "testimonial-author" >
        <
        img src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
        alt = "Client" / >
        <
        div > < h4 > Rajesh Kumar < /h4><span>Delhi</span > < /div> <
        /div> <
        /div> <
        /div> <
        /section>

        { /* CTA SECTION */ } <
        section className = "cta-section" >
        <
        div className = "cta-content" >
        <
        h2 > Need Immediate Assistance ? < /h2> <
        p > Our team is available 24 / 7
        for any medical emergency. < /p> <
        div className = "cta-buttons" >
        <
        a href = "tel:1800123456"
        className = "cta-btn primary" > 📞Call : 1800 - 123 - 456 < /a> <
        a href = "https://wa.me/919876543210"
        className = "cta-btn secondary" > 💬WhatsApp < /a> <
        /div> <
        /div> <
        /section>

        { /* FOOTER */ } <
        footer className = "footer" >
        <
        div className = "footer-container" >
        <
        div className = "footer-col" >
        <
        div className = "logo" >
        <
        span className = "logo-icon" > 🏥 < /span> <
        span className = "logo-text" > ElderlyCare < span className = "highlight" > 24 < /span></span >
        <
        /div> <
        p > Compassionate healthcare at home across India. < /p> <
        /div> <
        div className = "footer-col" >
        <
        h4 > Quick Links < /h4> <
        ul >
        <
        li > < a href = "#about" > About < /a></li >
        <
        li > < a href = "#services" > Services < /a></li >
        <
        li > < a href = "#contact" > Contact < /a></li >
        <
        /ul> <
        /div> <
        div className = "footer-col" >
        <
        h4 > Contact < /h4> <
        ul >
        <
        li > 📞1800 - 123 - 456 < /li> <
        li > ✉️care @elderlycare24.com < /li> <
        /ul> <
        /div> <
        /div> <
        div className = "footer-bottom" >
        <
        p > ©2026 ElderlyCare24.All rights reserved. < /p> <
        /div> <
        /footer>

        { /* ✅ BOOK NOW MODAL */ } {
            showModal && ( <
                div className = "modal-overlay"
                onClick = { closeModal } >
                <
                div className = "modal-content"
                onClick = {
                    (e) => e.stopPropagation() } >
                <
                button className = "modal-close"
                onClick = { closeModal } > ✕ < /button>

                <
                div className = "modal-header" >
                <
                div className = "modal-icon" > 📋 < /div> <
                h2 > Book Your Care Service < /h2> <
                p > Fill the form below & we 'll contact you within 30 minutes</p> <
                /div>

                <
                form onSubmit = { handleSubmit }
                className = "modal-form" >
                <
                div className = "form-row" >
                <
                div className = "form-group" >
                <
                label > Patient 's Name *</label> <
                input type = "text"
                name = "name"
                placeholder = "Enter full name"
                required value = { formData.name }
                onChange = { handleInputChange }
                /> <
                /div> <
                div className = "form-group" >
                <
                label > Phone Number * < /label> <
                input type = "tel"
                name = "phone"
                placeholder = "10-digit number"
                required value = { formData.phone }
                onChange = { handleInputChange }
                pattern = "[0-9]{10}" /
                >
                <
                /div> <
                /div>

                <
                div className = "form-row" >
                <
                div className = "form-group" >
                <
                label > City * < /label> <
                select name = "city"
                value = { formData.city }
                onChange = { handleInputChange }
                required >
                <
                option value = "" > Select City < /option> <
                option value = "mumbai" > Mumbai < /option> <
                option value = "delhi" > Delhi NCR < /option> <
                option value = "pune" > Pune < /option> <
                option value = "bangalore" > Bangalore < /option> <
                option value = "hyderabad" > Hyderabad < /option> <
                /select> <
                /div> <
                div className = "form-group" >
                <
                label > Service Needed * < /label> <
                select name = "service"
                value = { formData.service }
                onChange = { handleInputChange }
                required >
                <
                option value = "" > Select Service < /option> {
                    services.map(s => ( <
                        option key = { s.id }
                        value = { s.id } > { s.icon } { s.name } < /option>
                    ))
                } <
                /select> <
                /div> <
                /div>

                <
                div className = "form-group" >
                <
                label > Additional Requirements(Optional) < /label> <
                textarea placeholder = "Tell us about specific needs, preferred timing, etc."
                rows = "3"
                name = "requirements" >
                < /textarea> <
                /div>

                <
                div className = "modal-benefits" >
                <
                span > ✨ < /span> <
                p > Free consultation• Verified caregivers• No hidden charges• Cancel anytime < /p> <
                /div>

                <
                button type = "submit"
                className = "modal-submit"
                disabled = { isSubmitting } > {
                    isSubmitting ? ( <
                        span className = "loading" >
                        <
                        span className = "spinner" > < /span>
                        Processing... <
                        /span>
                    ) : (
                        "✓ Confirm Booking Request"
                    )
                } <
                /button>

                <
                p className = "modal-note" > 🔒Your information is secure with us < /p> <
                /form> <
                /div> <
                /div>
            )
        } <
        /div>
    );
}

export default Home;