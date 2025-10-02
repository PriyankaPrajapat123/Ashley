
"use client";
import React, { useState } from "react";
import InfiniteSlider from "./infiniteSlider";
import styles from "@/styles/Home.module.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Newman",
    role: "Envato market",
    image: "/images/team_one.jpg",
    text: "This creative agency stands out with their exceptional talent and expertise. Their ability to think outside the box and bring unique ideas to life is truly impressive. With meticulous attention to detail, they consistently deliver visually stunning and impactful work."
  },
  {
    id: 2,
    name: "Emma Trueman",
    role: "Envato market",
    image: "/images/team_two.jpg",
    text: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."
  },
  {
    id: 3,
    name: "Sarah Newman",
    role: "Envato market",
    image: "/images/team_three.jpg",
    text: "This creative agency stands out with their exceptional talent and expertise. Their ability to think outside the box and bring unique ideas to life is truly impressive. With meticulous attention to detail, they consistently deliver visually stunning and impactful work."
  },
  {
    id: 4,
    name: "Emma Trueman",
    role: "Envato market",
    image: "/images/team_four.jpg",
    text: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."
  },
  {
    id: 5,
    name: "Sarah Newman",
    role: "Envato market",
    image: "/images/customer_one.jpg",
    text: "This creative agency stands out with their exceptional talent and expertise. Their ability to think outside the box and bring unique ideas to life is truly impressive. With meticulous attention to detail, they consistently deliver visually stunning and impactful work."
  },
  {
    id: 6,
    name: "Emma Trueman",
    role: "Envato market",
    image: "/images/customer_two.jpg",
    text: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."
  },
  {
    id: 7,
    name: "Sarah Newman",
    role: "Envato market",
    image: "/images/customer_three.jpg",
    text: "This creative agency stands out with their exceptional talent and expertise. Their ability to think outside the box and bring unique ideas to life is truly impressive. With meticulous attention to detail, they consistently deliver visually stunning and impactful work."
  }
];

const TestimonialSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <>
      <section className={styles.testimonialSection}>
        <div className="container">
          <div className="row">
            <div className="col-lg-10">

              <span className="mil-suptitle mil-suptitle-right mil-suptitle-dark mil-up">Customer reviews are a valuable source <br />of information for both businesses and consumers.</span>

            </div>
          </div>
          <div >
            <h2 className="text-center text-black mb-60">Customer <span className="mil-thin">Voices:</span> <br />Hear What <span className="mil-thin">They Say!</span></h2>
            <div className={styles.avatarWrapper}>
              {testimonials.map((item, index) => (
                <div
                  key={item.id}
                  className={`${styles.avatar} ${index === activeIndex ? styles.active : ""
                    }`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={item.image} alt={item.name} className={styles.avatarImg} />
                </div>
              ))}
            </div>

            <div className={styles.testimonialBox}>
              <div className={styles.testimonialContent}>
                <p className={styles.quote}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                  <path d="M 13.5 10 A 8.5 8.5 0 0 0 13.5 27 A 8.5 8.5 0 0 0 18.291016 25.519531 C 17.422273 29.222843 15.877848 31.803343 14.357422 33.589844 C 12.068414 36.279429 9.9433594 37.107422 9.9433594 37.107422 A 1.50015 1.50015 0 1 0 11.056641 39.892578 C 11.056641 39.892578 13.931586 38.720571 16.642578 35.535156 C 19.35357 32.349741 22 27.072581 22 19 A 1.50015 1.50015 0 0 0 21.984375 18.78125 A 8.5 8.5 0 0 0 13.5 10 z M 34.5 10 A 8.5 8.5 0 0 0 34.5 27 A 8.5 8.5 0 0 0 39.291016 25.519531 C 38.422273 29.222843 36.877848 31.803343 35.357422 33.589844 C 33.068414 36.279429 30.943359 37.107422 30.943359 37.107422 A 1.50015 1.50015 0 1 0 32.056641 39.892578 C 32.056641 39.892578 34.931586 38.720571 37.642578 35.535156 C 40.35357 32.349741 43 27.072581 43 19 A 1.50015 1.50015 0 0 0 42.984375 18.78125 A 8.5 8.5 0 0 0 34.5 10 z" fill="#ff9800"></path>
                </svg></p>
                <h3 className={`${styles.teamName} text-black`}>{testimonials[activeIndex].name}</h3>
                <span className={`${styles.testimonialRole} mb-30`}>
                  {testimonials[activeIndex].role}
                </span>

                {/* <p className={styles.testimonialText}>
                  {testimonials[activeIndex].text}
                </p> */}
                <div className={styles.sliderWrapper}>
                  <div
                    className={styles.sliderContainer}
                    style={{
                      transform: `translateX(-${activeIndex * 100}%)`,
                    }}
                  >
                    {testimonials.map((item) => (
                      <div key={item.id} className={styles.testslide}>
                        <p className={styles.testimonialText}>
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>


              </div>
              <div className={styles.navButtons}>
                <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevSlide}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" >
                  <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                </svg></button>
                <button className={styles.navBtn} onClick={nextSlide}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" >
                  <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                </svg></button>
              </div>
            </div>


          </div>
        </div>
      </section>
      <InfiniteSlider />
    </>
  );
};

export default TestimonialSlider;
