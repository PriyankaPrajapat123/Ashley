"use client";

import React, { useState, FC } from "react";
import Hero from "@/components/hero/hero";
import Blog from "@/components/blog/blog";
import { blogs } from "../api/blogData";
import Link from "next/link";
import ContactSection from '@/components/contactsection/contactsection';
import styles from "@/styles/Blog.module.css";


// Category Button Component
const CategoryItem: FC<{ category: string; isSelected: boolean; onClick: () => void }> = ({ category, isSelected, onClick }) => (
    <button
        className={`${styles.button} ${isSelected ? styles.active : styles.inactive}`}
        onClick={onClick}
    >
        {category}
    </button>
);

// Blog Card Component
const BlogCard: FC<{ post: typeof blogs[0] }> = ({ post }) => (
    <Link  data-cursor="MORE" href={`/blog/${post.id}`} className={styles.blogcard}>
        <div className={styles.imageContainer}>
            <img src={post.imageUrl} alt={post.title} />
        </div>
        <div className={styles.postContent}>
            <div className={styles.millabels}>
                <p className="text-yellow mil-label mil-upper mr-15">{post.category}</p>
                <p className="mil-label mil-upper">{post.date}</p>
            </div>
            <h4 className="mb-30 text-black">{post.title}</h4>
            <p className={styles.posttext}>{post.summary}</p>
            <div className="mil-link text-black">
                <span className="mr-15">Read More</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow mil-dark">
                    <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                </svg>
            </div>
        </div>
    </Link>
);

// Main Blogs Page Component
const Blogs: FC = () => {
    const [selectedCategory, setSelectedCategory] = useState("All categories");
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 3;

    const categories = [...Array.from(new Set(blogs.map((post) => post.category))), "All categories"];

    const filteredBlogs = selectedCategory === "All categories"
        ? blogs
        : blogs.filter((post) => post.category === selectedCategory);

    const totalPages = Math.ceil(filteredBlogs.length / postsPerPage);

    // Slice posts for current page
    const displayedPosts = filteredBlogs.slice(
        (currentPage - 1) * postsPerPage,
        currentPage * postsPerPage
    );

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
        setCurrentPage(1); // Reset page on category change
    };

    return (
        <>
            <div className="mb-120">
                <Hero
                    breadcrumb="BLOG"
                    title="Exploring "
                    highlight="the World"
                    subtitle="Through Our Blog"
                    buttonText="Publications"
                    sectionClassName="bloghero"
                />
                <Blog />
            </div>

            <div className="container mil-p-120-120">
                {/* Category Buttons */}
                <div className="row align-items-center mb-30">
                    <div className="col-lg-4 mb-30">
                        <h3 className="text-black">Categories:</h3>
                    </div>
                    <div className="col-lg-8 mb-30">
                        <div className="d-flex justify-content-end gap-2 flex-wrap">
                            {categories.map((category) => (
                                <CategoryItem
                                    key={category}
                                    category={category}
                                    isSelected={selectedCategory === category}
                                    onClick={() => handleCategoryChange(category)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="row">
                    <div className="col-lg-12">
                        {displayedPosts.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                </div>

                {/* Pagination */}
                {filteredBlogs.length > postsPerPage && (
                    <div className="d-flex justify-content-center mt-8 gap-md-2 gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                className={`mil-pagination-btn ${currentPage === page ? "active" : ""}`}
                                onClick={() => handlePageChange(page)}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                )}
            </div>

          <ContactSection 
  heading={
    <>
      Ready to bring <span className="mil-thin">your ideas</span> to
      <span className="mil-thin">life?</span>
      <br />
      We&apos;re <span className="mil-thin">here to help</span>
    </>
  }
/>

        </>
    );
};

export default Blogs;
