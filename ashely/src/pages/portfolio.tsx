import React from 'react';
import ContactSection from '@/components/contactsection/contactsection';
import Hero from '@/components/hero/hero';
import styles from '@/styles/Portfolio.module.css';
// Sample data for the gallery items.
const galleryItems = [
  {
    image: "/images/portfolio_one.jpg",
    category: "Branding",
    date: "MAY 29 2023",
    title: "Interior design studio"
  },
  {
    image: "/images/portfolio_two.jpg",
    category: "Design",
    date: "MAY 29 2023",
    title: "Home Security Camera"
  },
  {
    image: "/images/portfolio_three.jpg",
    category: "Design",
    date: "MAY 29 2023",
    title: "Kemia Honest Skincare"
  },
  {
    image: "/images/portfolio_four.jpg",
    category: "Photography",
    date: "MAY 29 2023",
    title: "Cascade of Lava"
  },
  {
    image: "/images/portfolio_five.jpg",
    category: "DESIGN",
    date: "MAY 29 2023",
    title: "Air Pro by Molekule"
  },
  {
    image: "/images/portfolio_six.jpg",
    category: "DESIGN",
    date: "MAY 29 2023",
    title: "Tony's Chocolonely"
  }
];



// Main Page Component
export default function PortfolioPage() {
  return (
    <>
      <Hero
        breadcrumb="Portfolio"
        title="Designing a"
        highlight="Better"
        subtitle="World Today"
        buttonText="Our Works"
        sectionClassName="portfoliohero"
      />
      <section id="portfolio" >
        <div className="container  mil-p-120-60">
          <div className="">

            <div className={`${styles.content} row`}>
              {galleryItems.map((item, index) => (
                <div className={styles.group} key={index}>
                  <div className={styles.imgwrapper}>
                    <img
                      src={item.image}
                      alt={item.title}

                    />
                  </div>

                  <div className={styles.description}>
                    <div className={styles.labeldes}>
                      <span className={styles.categoryname}>  {item.category}</span>
                      <span className="">{item.date}</span>
                    </div>
                    <div className="">

                      <h4 className={styles.heading}>{item.title}</h4>
                    </div>
                  </div>

                </div>))}
            </div>
          </div>
        </div>
      </section>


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
}