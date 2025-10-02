"use client";
import React from "react";
import servicesData, { Service } from "../../pages/api/servicesData";
import styles from "./otherservice.module.css";
import Link from "next/link";

const OtherServices: React.FC = () => {
  return (
    <section className="mil-p-120-90 ">
      <div className="container">
        <div className="row align-items-center mb-30">
                            <div className="col-lg-6 mb-30">
                                <h3 className="text-black" >Other services</h3>
                            </div>
                            <div className="col-lg-6 mb-30 text-end">
                                <div >
                                    <Link href="/service" className="mil-link" >
                                        <span className="mr-15 text-black">View all</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow mil-dark">
                        <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                    </svg></Link>
                                </div>
                            </div>
                        </div>
          
     
            <div className="row">
              {servicesData.slice(0, 3).map((service: Service) => (
                <div key={service.id} className="col-lg-4">
                  <Link href={`/services/${service.id}`} className={styles.cardBox} >
                    <h4 className={`${styles.title} mb-30 text-black`}>{service.title}</h4>
                    <p className="mb-30">{service.description}</p>
                    <ul className={styles.servicelist}>

                      {service.points.map((point) => (
                        <li key={point.id}>{point.title}</li>
                      ))}

                    </ul>
                            <div  className="mil-link" >
                                        <span className="mr-15 text-black">READ MORE</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow mil-dark">
                        <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                    </svg></div>




                  </Link>
                </div>
              ))}
            </div>
          
        
      </div>
    </section>
  );
};

export default OtherServices;
