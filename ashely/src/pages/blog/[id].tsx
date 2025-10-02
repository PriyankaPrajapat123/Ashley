"use client";

import React from "react";
import { useRouter } from "next/router";
import { blogs } from "../api/blogData";
import styles from "@/styles/BlogDetail.module.css";
import Link from "next/link";
import Blog from '@/components/blog/blog';

const BlogDetail: React.FC = () => {
    const router = useRouter();
    const { id } = router.query; // <-- page router gives query params

    // router.query.id can be string | string[] | undefined
    const blogId = Array.isArray(id) ? id[0] : id;

    const blog = blogs.find((b) => b.id.toString() === blogId);

    if (!blog) {
        return <p className="text-center mt-20 text-lg">Blog not found!</p>;
    }

    return (
        <>
            <section className={styles.heroContainer}>
                <div className="container">
                    <ul className="breadcrumbs text-center mb-60">
                        <li className="afterline"><Link href="/">Homepage</Link></li>
                        <li className="afterline"><Link href="/blog">Blog</Link></li>
                        <li><Link href="#">Publication</Link></li>
                    </ul>

                    <h2 className="text-black">{blog.title}</h2>

                </div>
            </section>
            <section className="blogsection mil-p-120-90">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-12">
                            <div className={styles.imgwrapper}>
                                <img src={blog.imageUrl} alt={blog.title} className="w-full rounded-lg mb-6" />
                            </div>
                            <div className={`${styles.infowrapper} mb-90`}>
                                <div>Category: &nbsp;<span className="text-black">Technology</span></div>
                                <div>Date: &nbsp;<span className="text-black">April 2023</span></div>
                                <div>Author: &nbsp;<span className="text-black">Paul Trueman</span></div>
                            </div>

                        </div>

                        <div className="col-lg-8">
                            <p className="text-xl mb-60 text-black">Are you passionate about design and interested in pursuing a career as a graphic designer? Graphic design is a dynamic field that combines creativity, technical skills, and a keen eye for aesthetics. Whether you're a beginner or someone looking to enhance their skills, this article will guide you through 10 simple steps to become a graphic designer.</p>
                            <blockquote className="mb-60">"Creativity is intelligence having fun." - Albert Einstein</blockquote>

                            <h5 className="mb-30 text-black">Understand the Field</h5>
                            <p className="mb-60">Start by gaining a comprehensive understanding of what graphic design entails. Research the different types of graphic design, such as branding, web design, print design, and illustration. Explore the work of successful graphic designers and analyze their portfolios to learn about various design styles and techniques.</p>
                            <h5 className="mb-30 text-black">Get a Design Education</h5>
                            <p className="mb-60">While formal education is not always a requirement, it can provide you with a solid foundation and enhance your credibility as a graphic designer. Consider pursuing a degree or diploma in graphic design or a related field. Look for reputable design schools or online courses that offer comprehensive programs to learn both theory and practical skills.</p>
                            <h5 className="mb-30 text-black">Build Your Portfolio</h5>
                            <p className="mb-60">Your portfolio is your calling card as a graphic designer. Compile a collection of your best design projects to showcase your abilities and style. Include a variety of work, such as logos, brochures, websites, or illustrations, to demonstrate your versatility. Constantly update your portfolio as you complete new projects or improve existing ones.</p>
                            <h5 className="mb-30 text-black">Gain Practical Experience</h5>
                            <p className="mb-60">To become a successful graphic designer, practical experience is crucial. Seek internships, freelance opportunities, or entry-level positions to gain hands-on experience in the field. This will allow you to apply your skills in real-world scenarios, understand client requirements, work with deadlines, and collaborate with others in a professional environment.</p>
                            <h5 className="mb-30 text-black">Build Your Portfolio</h5>
                            <p className="mb-60">Your portfolio is your calling card as a graphic designer. Compile a collection of your best design projects to showcase your abilities and style. Include a variety of work, such as logos, brochures, websites, or illustrations, to demonstrate your versatility. Constantly update your portfolio as you complete new projects or improve existing ones.</p>

                            <h5 className="mb-30 text-black">Gain Practical Experience</h5>
                            <p className="mb-60">To become a successful graphic designer, practical experience is crucial. Seek internships, freelance opportunities, or entry-level positions to gain hands-on experience in the field. This will allow you to apply your skills in real-world scenarios, understand client requirements, work with deadlines, and collaborate with others in a professional environment.</p>
                            <div className="row">
                                <div className="col-lg-6">

                                    <div className={styles.imgwrapper}>
                                        <img src="/images/blog_one.jpg" alt="" />                                        </div>

                                </div>
                                <div className="col-lg-6">
                                    <div className={styles.imgwrapper}>
                                        <img src="/images/blog_two.jpg" alt="" />                                        </div>


                                </div>
                            </div>
                            <p className="mb-60">Remember that creativity is at the core of graphic design. Embrace your creativity, experiment with different ideas, and think outside the box to create unique and impactful designs. Don't be afraid to take risks and push the boundaries of traditional design. Steve Jobs once said:</p>
                            <blockquote className="mb-60">
                                "Design is not just what it looks like and feels like. Design is how it works." So go ahead, unleash your creativity, and embark on your path to becoming a graphic designer!
                            </blockquote>
                            <p className="mb-30">In addition to the aforementioned steps, other important aspects of becoming a graphic designer include networking with industry professionals, staying updated on design trends and technologies, and continuously learning and improving your skills.</p>
                            <p className="mb-30">In addition to the aforementioned steps, other important aspects of becoming a graphic designer include networking with industry professionals, staying updated on design trends and technologies, and continuously learning and improving your skills.</p>

                        </div>



                    </div>
                </div>
            </section>

            <Blog />

        </>


    );
};

export default BlogDetail;
