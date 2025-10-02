"use client";

import React from "react";
import Link from "next/link";
import styles from "./PricingItem.module.css";
import ButtonComponent from "../button/button";


interface PricingItemProps {
    items: {
        price: string;
        title: string;
        description: string;
        discount: string;
    }[];
}

const PricingItem: React.FC<PricingItemProps> = ({ items }) => {
    return (
        <section className="bg-black text-white mil-p-120-120">
            <div className="container">
                <div className="text-center">
                    <h2 className="mb-30">
                        Reasonable <span className="mil-thin">prices</span> <br />
                        for innovative <span className="mil-thin">solutions</span>
                    </h2>
                    <p className="mb-120 text-secondary">
                        At our agency, we have a unique approach to web design and development. <br />
                        We believe in creating in terms of user experience, functionality.
                    </p>
                </div>

                {items.map((item, index) => (
                    <Link key={index} href="/contact">
                        <div className={styles.priceCard}>
                            <div className="row align-items-center">
                                <div className="col-lg-2">
                                    <div className={`${styles.pricenumber} mb-30`}>
                                        <span className={`${styles.dollarsign}  mil-thin`}>$</span>
                                        <span className="text-yellow">{item.price}</span>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <h5 className=" mb-30 mil-muted">{item.title}</h5>
                                </div>
                                <div className="col-lg-4">
                                    <p className="mil-light-soft mb-30">{item.description}</p>
                                </div>
                                <div className="col-lg-2">
                                    <div className="mb-30 d-flex justify-content-end">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow bg-yellow ">
                                            <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}

                              <div className="text-center mt-60">
                                 <ButtonComponent text="individual solution" href="/contact" />
                              </div>

            </div>
        </section>
    );
};

export default PricingItem;
