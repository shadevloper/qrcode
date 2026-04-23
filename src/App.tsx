import { useState } from "react";
import logo from "./assets/amster-logo.png"; 
// import prospectusPDF from "./assets/prospectus.pdf";
import "./App.css";
import { IoLogoInstagram } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { MdLocationOn, MdMyLocation, } from "react-icons/md";
// import { FaInstagram, FaWhatsapp, FaFacebookF, FaMapMarkerAlt } from "react-icons/fa";

const LandingPage = () => {
  const [coords, setCoords] = useState<{lat: number; lng: number} | null>(null);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCoords({ lat, lng });
        const url = `https://maps.app.goo.gl/LXDmphpZC7Qee28ZA`;
        window.open(url, '_blank');
      },
      // (error) => {
      //   alert("Location access denied. Please enable location permissions.");
      // }
    );
  };

  return (
    <div className="w-full">

<div className="hero">
     {/* LOGO */}
        <img src={logo} alt="logo" className="logo" />
  <div className="hero-content">
    <p className="hero-subtitle">WELCOME </p>
    
    <h1 className="hero-title">AMSTER IMMIGRATION GROUP 
</h1>
    <p className="hero-text">
      Your Best Immigration Partner
    </p>
  </div>
</div>

<div className="connect">
  <p className="connect-subtitle">STAY CONNECTED</p>
  <h2 className="connect-title">Connect With Us</h2>


  <div className="button-group">
         <a href="https://www.instagram.com/amsteroverseas/" target="_blank" rel="noopener noreferrer">
    <button className="btn instagram">
 <span><IoLogoInstagram /> Follow us on Instagram</span> →
    </button>
</a>
    <a href="https://wa.me/919072722532" target="_blank" rel="noopener noreferrer">
    <button className="btn whatsapp">
      <span><FaWhatsapp /> Chat with us on WhatsApp</span> →
    </button>
    </a>

    <a href="https://www.facebook.com/amsteroverseas/" target="_blank" rel="noopener noreferrer">
    <button className="btn facebook">
      <span><FaFacebookF /> Connect on Facebook</span> →
    </button>
    </a>
    <a href="https://www.youtube.com/channel/UCQ33fePMsXc-ploQGgfMdRA" target="_blank" rel="noopener noreferrer">
    <button className="btn youtube">
      <span><FaYoutube /> Watch on Youtube</span> →
    </button>
    </a>

    <button className="btn location" onClick={handleGetLocation}>
      <span>{coords ? <MdMyLocation /> : <MdLocationOn />} {coords ? 'Your Location Loaded' : 'Get My Location'}</span> →
    </button>

    {/* <a href={prospectusPDF} download="Speedwings_Prospectus.pdf" target="_blank" rel="noopener noreferrer">
      <button className="btn pdf">
        <span><MdDownload /> Download Prospectus</span> →
      </button>
    </a> */}
  </div>
</div>
    </div>
  );
};

export default LandingPage;