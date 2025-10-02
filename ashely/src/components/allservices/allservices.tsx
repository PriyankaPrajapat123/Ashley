"use client";
import React from "react";
import servicesData, { Service } from "../../pages/api/servicesData";
import styles from "./allservices.module.css";
import Link from "next/link";

const AllServices: React.FC = () => {
  return (
    <section data-bg="dark" className="mil-p-120-60 bg-black text-white">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">

          </div>
          <div className="col-lg-7">
            <div className="row">
              {servicesData.map((service: Service) => (
                <div key={service.id} className={`col-md-6 col-lg-6 ${styles.cardBox}`}>
                  <Link href={`/services/${service.id}`} >
                    <h4 className={`${styles.title} mb-30`}>{service.title}</h4>
                    <p className={styles.description}>{service.description}</p>
                    <ul className={styles.servicelist}>

                      {service.points.map((point) => (
                        <li key={point.id}>{point.title}</li>
                      ))}

                    </ul>
                    < div className={styles.readMoreLink}>
                      <span>{service.linkText}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow">
                        <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z" fill="#ff9800"></path>
                      </svg>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllServices;
