"use client";

import { JSX, useEffect, useState } from "react";
import styles from "./Preloader.module.css";

export default function Preloader(): JSX.Element {
  const [step, setStep] = useState<number>(1);

  useEffect(() => {
    // Step 1 -> Step 2 after 1s
    const timer1 = setTimeout(() => setStep(2), 1000);

    // Step 2 -> Step 3 after 3s
    const timer2 = setTimeout(() => setStep(3), 3000);

    // Step 3 -> hide preloader after 5s
    const timer3 = setTimeout(() => setStep(0), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  if (step === 0) return <></>; // finished preloader

  return (
    <div className={styles.preloader}>
      {step === 1 && (
        <h3 className={styles.text}>
          <span className={`${styles.word} ${styles.delay1}`}>Pioneering</span>{" "}
          <span className={`${styles.word} ${styles.bold} ${styles.delay2}`}>
            Creative
          </span>{" "}
          <span className={`${styles.word} ${styles.delay3}`}>Excellence</span>
        </h3>
      )}

      {step === 2 && <div className={styles.orangeBlock}></div>}

    {step >= 3 && (
  <h4
    className={`text-white ${step === 3 ? styles.showText : styles.hideText}`}
  >
    Ashley.Com
  </h4>
)}

    </div>
  );
}
