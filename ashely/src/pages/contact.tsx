import React from "react";
import Hero from "@/components/hero/hero";
import Map from "@/components/map/map";
import ContactForm from "@/components/contactForm/contactForm"; 

export default function Contact() {
  return (
   <>
   
    <Hero
        breadcrumb="Contact"
        title="Get in touch! "
        highlight=""
        subtitle=" "
        buttonText="Send message"
        sectionClassName="contacthero"
        url="#contact"   
      />
      <Map/>
      <ContactForm/>
   </>
  );
}
