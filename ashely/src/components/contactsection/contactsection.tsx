import React from "react";
import styles from "./contactsection.module.css";
import ButtonComponent from "../button/button";

interface ContactSectionProps {
 heading: React.ReactNode; // dynamic heading text
}

const ContactSection: React.FC<ContactSectionProps> = ({ heading }) => {
  return (
    <section data-bg="light" className="mil-p-120-120 mil-soft-bg">
      {/* Small top text */}
      <div className="row">
        <div className="col-lg-10">
          <p className={styles.subheading}>
            Looking to make your mark? We’ll help you turn 
            <br/>
            your project into a success story.
          </p>
        </div>
      </div>

      {/* Main Heading */}
      <div className="text-center">
        <h2 className="mb-60 text-black">
          {heading}
        </h2>

        {/* Button */}
        <ButtonComponent text="Contact us" href="#contact" />
      </div>
    </section>
  );
};

export default ContactSection;
