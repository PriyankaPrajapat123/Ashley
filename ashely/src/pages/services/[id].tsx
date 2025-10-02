"use client";

import React from "react";
import { useRouter } from "next/router"; // ✅ Pages Router
import servicesData from "../api/servicesData"; // adjust path if needed
import Accordion from "@/components/Accordion/Accordion";
import Link from "next/link";
import PricingItem from "@/components/PricingItem/PricingItem";
import pricingItems from "../api/pricingData";
import OtherServices from "@/components/otherservice/otherservice";
const ServiceDetail: React.FC = () => {
  const router = useRouter();
  const { id } = router.query; // ✅ get id from URL

  const service = servicesData.find((b) => b.id.toString() === id);

  if (!service) {
    return <p className="text-center mt-20 text-lg">Service not found!</p>;
  }

  return (
    <>
      <section className="pt-150">
        <div className="container">
          <ul className="breadcrumbs text-center mb-60">
            <li className="afterline"><Link href="/">Homepage</Link></li>
            <li className="afterline"><Link href="/services">Services</Link></li>
            <li><Link href="#">{service.title}</Link></li>
          </ul>

          <h1 className="text-black mb-60">{service.title}</h1>
          <Link
            href="#service"
            className="mil-link text-black mil-arrow-place mil-down-arrow"
          >
            <span className="mr-15">About service</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="mil-arrow mil-dark"
            >
              <path d="M14 5.34c-.26 0-.52.1-.71.3l-.09.08c-.39.39-.39 1.02 0 1.41L17.07 11H4c-.55 0-1 .45-1 1s.45 1 1 1h13.07l-3.86 3.86c-.39.39-.39 1.02 0 1.41l.09.09c.39.39 1.02.39 1.41 0l5.66-5.66c.39-.39.39-1.02 0-1.41L14.71 5.64c-.2-.2-.45-.3-.71-.3z"></path>
            </svg>
          </Link>
        </div>
      </section>

      <section id="service" className="mil-p-120-90">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 mb-90">
              <h4 className="mb-30 text-black">
                Your <span className="mil-thin">Approach</span> <br />
                and <span className="mil-thin">Work Specifics</span>
              </h4>
              <p className="mb-30">
                At our agency, we have a unique approach to web design and
                development. We believe in creating websites that not only look
                great but also perform well in terms of user experience,
                functionality, and search engine optimization.
              </p>
              <Link href="#" className="mil-link mil-arrow-place">
                <span className="mr-15">View works</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mil-arrow mil-dark"
                >
                  <path d="M14 5.34c-.26 0-.52.1-.71.3l-.09.08c-.39.39-.39 1.02 0 1.41L17.07 11H4c-.55 0-1 .45-1 1s.45 1 1 1h13.07l-3.86 3.86c-.39.39-.39 1.02 0 1.41l.09.09c.39.39 1.02.39 1.41 0l5.66-5.66c.39-.39.39-1.02 0-1.41L14.71 5.64c-.2-.2-.45-.3-.71-.3z"></path>
                </svg>
              </Link>
            </div>
            <div className="col-lg-6">

  <Accordion points={service.points} />


            </div>

          </div>
        </div>
      </section>

      
         
{/* Prices */}
<PricingItem items={pricingItems} /> 

{/* other service */}
<OtherServices />

    </>
  );
};

export default ServiceDetail;
