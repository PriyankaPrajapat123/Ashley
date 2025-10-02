"use client";
import React from "react";
import styles from "./service.module.css";
import Link from "next/link";
import ButtonComponent from "../button/button";
import servicesData from "@/pages/api/servicesData";
import { useEffect, useState } from "react";

export default function Services() {

  const [services, setServices] = useState<any[]>([]); // use any[]

  useEffect(() => {
    setServices(servicesData); // set imported data to state
  }, []);
  return (
    <>

      <section className={`${styles.serviceSection} text-center text-white pt-120`} >
        <div className="container ">
          <div className="mb-120">
            <div className="row">
              <div className="col-lg-10">
                <span className={styles.subheading}>Professionals focused on helping your brand<br /> grow and move forward.</span>
              </div>
            </div>
            <div className="d-md-flex d-block justify-content-center align-items-center mb-15">
              <span className={styles.textImg}>
                <img src="/images/team_one.jpg" alt="Team Member" />
              </span>            <h2 className="text-86 tex-center">Unique <span className="mil-thin">Ideas</span></h2>
            </div>
            <div className="d-md-flex d-block justify-content-center align-items-center mb-15">
              <h2 className="text-86 tex-center mr-30">For Your  <span className="mil-thin">Business.</span></h2>
              <ButtonComponent text="WHAT WE DO" href="#what-we-do" />

            </div>


          </div>


          <div className={`row ${styles.servicesGrid}`}>
            {services.map((service) => (
              <div key={service.id} className={`col-md-6 col-lg-3 ${styles.servicesGridItem}`}>
                <Link className={styles.serviceCard} href="#">
                  <h5 className="mb-30 mil-muted">{service.title}</h5>
                  <p className="mil-light-soft mb-30">{service.description}</p>
                  <div className={`primarybtn ${styles.cardbtn}`} ><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path></svg></div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
