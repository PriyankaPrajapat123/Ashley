"use client";
import React from "react";
import AllServices from "@/components/allservices/allservices";
import ContactSection from '@/components/contactsection/contactsection';
import Hero from "@/components/hero/hero";


const Services: React.FC = () => {
  return (
    <>
      <section data-bg="dark" className="bg-black text-white " >
        <Hero
          breadcrumb="Services"
          title="This is "
          highlight="what"
          subtitle=" we do best"
          buttonText="Our services"
          sectionClassName="serviceshero"
        />
        <AllServices />
      </section>
      <ContactSection
        heading={
          <>
            Let’s make an  <span className="mil-thin">impact</span>

            <br />
            together. Ready <span className="mil-thin">when you are</span>
          </>
        }
      />
    </>
  );
};

export default Services;
