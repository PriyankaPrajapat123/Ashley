"use client";
import Image from "next/image";
import styles from "./DiscoverStudio.module.css";

export default function DiscoverStudio() {
    const discoverData = {
        titleBlack: "Discover Our",
        titleGray: " Studio",
        description1:
            "At our design studio, we are a collective of talented individuals ignited by our unwavering passion for transforming ideas into reality. With a harmonious blend of diverse backgrounds and a vast array of skill sets, we join forces to create compelling solutions for our esteemed clients.",
        description2:
            "Collaboration is at the heart of what we do. Our team thrives on the synergy that arises when unique perspectives converge, fostering an environment of boundless creativity. By harnessing our collective expertise, we produce extraordinary results that consistently surpass expectations.",
        author: {
            image: "/images/team_one.jpg", // fixed image path for Next.js public folder
            name: "Jane Doe",
            highlight: "Passionately Creating",
            text: " Design Wonders",
            highlighttext: " Unleashing ",
            secondtext: "Boundless Creativity"
        },
        image: "/images/discover_img.jpg", // fixed image path for Next.js public folder
    };

    return (
        <section className=" " data-bg="light">
            <div className="container mil-p-120-30">
                <div className="row justify-content-between align-items-center">
                    {/* Left Content */}
                    <div className="col-lg-6 col-xl-5">
                        <div className="mb-90">
                            <h2 className={` mb-60 text-black`}>
                                <span className={styles.blackText}>{discoverData.titleBlack}</span>
                                <span className={styles.grayText}>{discoverData.titleGray}</span>
                            </h2>

                            <p className=" mb-30">{discoverData.description1}</p>
                            <p className="mb-60">{discoverData.description2}</p>

                            {/* Author Section */}
                            <div className={styles.aboutquote}>
                                <div className={styles.avatar}>
                                    <Image
                                        src={discoverData.author.image}
                                        alt={discoverData.author.name}
                                        width={50}
                                        height={50}
                                        className="rounded-circle"
                                    />
                                </div>
                                <div className={styles.authorInfo}>
                                    <h6 className={styles.authorText}>
                                        {discoverData.author.highlight}
                                        <span className="mil-thin">{discoverData.author.text}</span>
                                        {discoverData.author.highlighttext}
                                        <span className="mil-thin">{discoverData.author.secondtext}</span>
                                    </h6>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="col-lg-5">
                        <div className={`${styles.milaboutphoto} mb-90`}>


                            <div className={styles.millinesplace}><svg width="250" viewBox="0 0 300 1404" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.millines}>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M1 892L1 941H299V892C299 809.71 232.29 743 150 743C67.7096 743 1 809.71 1 892ZM0 942H300V892C300 809.157 232.843 742 150 742C67.1573 742 0 809.157 0 892L0 942Z" className={styles.milmove}></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M299 146V97L1 97V146C1 228.29 67.7096 295 150 295C232.29 295 299 228.29 299 146ZM300 96L0 96V146C0 228.843 67.1573 296 150 296C232.843 296 300 228.843 300 146V96Z" className={styles.milmove}></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M299 1H1V1403H299V1ZM0 0V1404H300V0H0Z"></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M150 -4.37115e-08L150 1404L149 1404L149 0L150 -4.37115e-08Z"></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M150 1324C232.29 1324 299 1257.29 299 1175C299 1092.71 232.29 1026 150 1026C67.7096 1026 1 1092.71 1 1175C1 1257.29 67.7096 1324 150 1324ZM150 1325C232.843 1325 300 1257.84 300 1175C300 1092.16 232.843 1025 150 1025C67.1573 1025 0 1092.16 0 1175C0 1257.84 67.1573 1325 150 1325Z" className={styles.milmove}></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M300 1175H0V1174H300V1175Z" className={styles.milmove}></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M150 678C232.29 678 299 611.29 299 529C299 446.71 232.29 380 150 380C67.7096 380 1 446.71 1 529C1 611.29 67.7096 678 150 678ZM150 679C232.843 679 300 611.843 300 529C300 446.157 232.843 379 150 379C67.1573 379 0 446.157 0 529C0 611.843 67.1573 679 150 679Z" className={styles.milmove}></path>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M299 380H1V678H299V380ZM0 379V679H300V379H0Z" className={styles.milmove}></path>
                            </svg></div>

                            <div className={styles.milimgframe}>
                                <Image
                                    src={discoverData.image}
                                    alt="Discover Studio"
                                    width={500}
                                    height={600}
                                    className="img-fluid "
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}