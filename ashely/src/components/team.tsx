"use client";
import React, { JSX } from "react";
import Image from "next/image";
import styles from "@/styles/Home.module.css";
import { FaBehance, FaDribbble, FaTwitter, FaGithub } from "react-icons/fa";
import ButtonComponent from "./button/button";

interface SocialLinks {
  Behance: string;
  twitter: string;
  github: string;
  dribbble: string;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  socials: SocialLinks;
}

// Team members array with type
const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Sophia Johnson",
    role: "Creative Director",
    image: "/images/team_one.jpg",
    socials: {
      Behance: "#",
      twitter: "#",
      github: "#",
      dribbble: "#"
    },
  },
  {
    id: 2,
    name: "Michael Smith",
    role: "UI/UX Designer",
    image: "/images/team_two.jpg",
    socials: {
      Behance: "#",
      twitter: "#",
      github: "#",
      dribbble: "#"
    },
  },
  {
    id: 3,
    name: "Emma Brown",
    role: "Frontend Developer",
    image: "/images/team_three.jpg",
    socials: {
      Behance: "#",
      twitter: "#",
      github: "#",
      dribbble: "#"
    },
  },
  {
    id: 4,
    name: "David Wilson",
    role: "Backend Developer",
    image: "/images/team_four.jpg",
    socials: {
      Behance: "#",
      twitter: "#",
      github: "#",
      dribbble: "#"
    },
  },
];

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export default function TeamSection(): JSX.Element {
  const teamRows = chunkArray<TeamMember>(teamMembers, 2);

  return (
    <section className="mil-p-120-30">
      <div className="container">
        <div className="row justify-content-between align-items-center">
          <div className="col-lg-5 col-xl-4">
            <div className="mb-90">
              <h2 className="text-68 mb-60 text-black">Meet Our Team</h2>
              <p className={`${styles.description} mb-30`}>
                We are talented individuals who are passionate about bringing
                ideas to life. With a diverse range of backgrounds and skill
                sets, we collaborate to produce effective solutions for our
                clients.
              </p>
              <p className={`${styles.description} mb-60`}>
                Together, our creative team is committed to delivering impactful
                work that exceeds expectations.
              </p>
              <div className="mb-60">
                <ButtonComponent text="READ MORE" href="#what-we-do" />
              </div>
              <h4 className="text-28 fw-medium text-black">
                <span className="mil-thin">We</span> delivering <br />
                <span className="mil-thin">exceptional</span> results.
              </h4>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="row mb-60">
              {teamRows.map((row, rowIdx) => (
                <div key={rowIdx} className={`${styles.teamRow} col-sm-6`}>
                  {rowIdx === teamRows.length - 1 && (
                    <p className={styles.agencyheading}>
                      <span className="text-yellow">*</span> The founders of our agency
                    </p>
                  )}

                  {row.map((member) => (
                    <div key={member.id} className={styles.memberCard}>
                      <div className={styles.imageWrapper}>
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={250}
                          height={250}
                          className={styles.memberImage}
                        />
                        <div className={styles.socialOverlay}>
                          <div>
                            <h3 className={styles.membername}>
                              {member.name}
                            </h3>
                            <p className={styles.role}>{member.role}</p>
                          </div>
                          <div className={styles.socialIcons}>
                            <a
                              href={member.socials.Behance}
                              aria-label="Behance"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FaBehance />
                            </a>
                            <a
                              href={member.socials.dribbble}
                              aria-label="Twitter"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FaDribbble />
                            </a>
                            <a
                              href={member.socials.twitter}
                              aria-label="github"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FaTwitter />
                            </a>
                            <a
                              href={member.socials.github}
                              aria-label="github"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FaGithub />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
