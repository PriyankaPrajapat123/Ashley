"use client";
import React from "react";

const Map: React.FC = () => {
  return (
    <section >

        <div >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.292!2d-73.6474!3d45.5552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91e5d89c799c9%3A0x4efb1791a6c8cd7!2sManoir%20Saint-Joseph!5e0!3m2!1sen!2sca!4v1691234567890!5m2!1sen!2sca"
           
            height="450"
            style={{ width: '100%', border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
       
      </div>
    </section>
  );
};

export default Map;
