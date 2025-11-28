import React from "react";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";

import ContactForm from "./components/Contactform/Contactform";
import Footer from "./components/Footer/Footer";
import "./index.css";

function App() {
  return (
    <div>
       <Navbar/>
      <Header />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
