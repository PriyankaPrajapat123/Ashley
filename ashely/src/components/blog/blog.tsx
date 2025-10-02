"use client";

import React from 'react';
import styles from './blog.module.css';
 import {blogs} from '@/pages/api/blogData';
 import { useEffect, useState } from "react";

const publications = [
  {
    id: 1,
    category: 'TECHNOLOGY',
    date: 'MAY 24 2023',
    title: 'How to Become a Graphic Designer in 10 Simple Steps',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos optio, beatae, eos necessitatibus nisi. Nam cupiditate, voluptatum voluptate temporibus esse dolores!',
    imageUrl: '/images/blog_one.jpg',
  },
  {
    id: 2,
    category: 'TECHNOLOGY',
    date: 'MAY 24 2023',
    title: '16 Best Graphic Design Online and Offline Courses',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos optio, beatae, eos necessitatibus nisi. Nam cupiditate, voluptatum voluptate temporibus esse dolores!',
    imageUrl: '/images/blog_two.jpg',
  },
];

const Blog = () => {
 const [publications, setPublications] = useState<any[]>([]); // use any[]

  useEffect(() => {
    setPublications(blogs); // set imported data to state
  }, []);

  return (
    <div className={`container  mil-p-120-60 ${styles.publicationsContainer}`}>
      {/* Header section with "Popular Publications" and "VIEW ALL" button */}
      <div className="row align-items-center mb-30">
        <div className='col-lg-6 mb-30'><h2 className="fw-medium text-42 text-black">Popular Publications:</h2></div>
        <div className='col-lg-6 mb-30 '>
          <a href="#" className={` justify-content-end  text-black d-flex align-items-center ${styles.viewAllLink}`}>
            <span className={`me-3 text-uppercase fw-bold ${styles.viewAllText}`}>View All</span>
            <button
              className="primarybtn bg-secondary"
              type="submit"
              aria-label="Subscribe"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
              </svg>
            </button>
          </a>
        </div>
      </div>

      {/* Publications grid */}
      <div className="row ">
        {publications.slice(0,2).map((publication) => (
          <div key={publication.id} className="col-lg-6">
            <div className={`card h-100 border-0  ${styles.publicationCard}`}>
              <img src={publication.imageUrl}  alt={publication.title} className='mb-30' />
              <div className={`card-body ${styles.cardBody}`}>
                <p className={`card-text mb-30  ${styles.categoryDate}`}>
                  <span className="text-yellow">{publication.category}</span>
                  <span className='text-lighblack'>{publication.date}</span>
                </p>
                <h3 className="card-title text-28 fw-medium mb-30">{publication.title}</h3>
                <p className="card-text text-lighblack mb-30 ">{publication.summary}</p>
                <a href="#" className={` text-black d-flex align-items-center ${styles.viewAllLink}`}>
            <span className={`me-3 text-uppercase fw-bold ${styles.viewAllText}`}>Read more</span>
            <button
              className="primarybtn bg-secondary"
              type="submit"
              aria-label="Subscribe"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  width="24" height="24" fill="currentColor">
                <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
              </svg>
            </button>
          </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;