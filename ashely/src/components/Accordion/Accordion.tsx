"use client";

import React from "react";
import styles from "./accordion.module.css";

interface Point {
  id: number;
  title: string;
  description?: string;
}

interface AccordionProps {
  points: Point[];
}

const Accordion: React.FC<AccordionProps> = ({ points }) => {
  return (
    <div className={styles.accordion} id="accordionExample">
      {points.map((point, index) => (
        <div className="accordion-item" key={point.id}>
          <h2 className="accordion-header" id={`heading-${point.id}`}>
            <button
              className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse-${point.id}`}
              aria-expanded={index === 0 ? "true" : "false"}
              aria-controls={`collapse-${point.id}`}
            >
              {point.title}
              <div className={styles.accordionIcon}>
                <span className={`${styles.plus} plus`}>+</span>
                <span className={`${styles.minus} minus`}>-</span>
              </div>
            </button>
          </h2>
          <div
            id={`collapse-${point.id}`}
            className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
            aria-labelledby={`heading-${point.id}`}
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">{point.description || point.title}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
