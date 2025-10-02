"use client";
import React from "react";
import styles from "@/styles/Home.module.css";

const images = [
  "/images/partner_one.svg",
"/images/partner_two.svg",
];

const InfiniteSlider = () => {
  // Repeat images enough times for smooth looping
  const repeatedImages = Array(6).fill(images).flat();

  return (
    <div className={styles.slider}>
      <div className={styles.slideTrack}>
        {repeatedImages.map((src, index) => (
          <div className={styles.slide} key={index}>
            <img src={src} alt={`slide-${index}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteSlider;