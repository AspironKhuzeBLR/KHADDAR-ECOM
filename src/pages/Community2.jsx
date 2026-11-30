import React, { useState, useRef, useEffect } from "react";
import "./Community.css";
import HeroVideo from "../components/HeroVideo";
import heroImage from '../images/HeroImage.jpg';

const Community2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [pawasSlide, setPawasSlide] = useState(0);
  const [showMorePawas, setShowMorePawas] = useState(false);
  const videoRef = useRef(null);

  const artisanImages = [
    "/blog-images/IMG_5384.JPG.jpeg",
    "/blog-images/IMG_5385.JPG.jpeg",
    "/blog-images/IMG_5386.JPG.jpeg",
    "/blog-images/IMG_5387.JPG.jpeg",
  ];

  const pawasImages = [
    "/blog-images/IMG_9239.JPEG",
    "/blog-images/IMG_9240.JPEG",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPawasSlide((prev) => (prev + 1) % pawasImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [pawasImages.length]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75; // 0.75x speed (slower)
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % artisanImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [artisanImages.length]);

  const handleOpenModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEmail("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate with backend API
    console.log("Email submitted:", email);
    alert("Thank you for joining our community! We'll be in touch soon.");
    handleCloseModal();
  };

  return (
    <div className="community-page community-page-v2 page-with-transparent-header">
      <HeroVideo
        title="Community"
        subtitle="Building bridges between tradition and innovation, one collaboration at a time."
        fullHeight={true}
        bgImage={heroImage}
        collectionSelector
        className="subtitle-tagline-size"
      />

      {/* Artisan Story Section */}
      <section className="artisan-story-section">
        <div className="container">
          <div className="artisan-story-wrapper">
            <div className="story-icon">❖</div>
            <span className="story-label">Artists & Allies</span>
            <h2 className="story-heading">A Varun Nimbolkar edit</h2>

            <div className="story-content-grid">
              {/* Decorative Pattern Elements */}
              <div className="story-pattern story-pattern-left">
                <div className="pattern-diamond"></div>
                <div className="pattern-dots"></div>
              </div>
              <div className="story-pattern story-pattern-right">
                <div className="pattern-diamond"></div>
                <div className="pattern-dots"></div>
              </div>

              {/* Photo Carousel */}
              <div className="story-photo-section">
                <div className="story-photo-wrapper">
                  <div className="carousel-container">
                    {artisanImages.map((image, index) => (
                      <div
                        key={index}
                        className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
                        style={{
                          opacity: index === currentSlide ? 1 : 0,
                          transform:
                            index === currentSlide ? "scale(1)" : "scale(0.95)",
                        }}
                      >
                        <img
                          src={image}
                          alt={`Artisan ${index + 1}`}
                          className="story-collage-image"
                        />
                        <div className="glow-sweep"></div>
                      </div>
                    ))}
                  </div>
                  <div className="image-outline-glow"></div>
                </div>
              </div>

              {/* Text Content */}
              <div className="story-text-content">
                <div className="text-decorative-accent"></div>
                <p className="story-paragraph">
                  At Khaddar, we celebrate creators who honor tradition while
                  shaping contemporary narratives. Varun Nimbolkar embodies this
                  spirit through his distinctive musical practice, where the
                  sitar becomes more than an instrument—it becomes a medium for
                  exploration, storytelling, and cultural dialogue. Trained in
                  Indian classical music and deeply rooted in its discipline,
                  Varun expands its possibilities by weaving together elements
                  of rock, blues, electronica, folk, and experimental
                  soundscapes.
                </p>
                <p className="story-paragraph">
                  His work reflects a belief that creativity thrives beyond
                  boundaries. Through original compositions, immersive
                  performances, and genre-defying collaborations, he creates
                  music that is both deeply personal and universally resonant.
                  Each piece carries traces of heritage while embracing
                  innovation, much like the artisans and makers who inspire
                  Khaddar’s journey.
                </p>
                <p className="story-paragraph">
                  What makes Varun’s artistic voice compelling is his ability to
                  connect the organic with the contemporary. His compositions
                  transform traditional sounds into modern experiences, inviting
                  listeners into spaces of reflection, emotion, and discovery.
                  Whether performing as a solo artist or with the Varun
                  Nimbolkar Collective, his music celebrates plurality,
                  curiosity, and the freedom to create without convention.
                </p>
                <p className="story-paragraph">
                  As part of the Khaddar Community, Varun represents a
                  generation of artists who preserve cultural roots while
                  confidently reimagining their future. His journey reminds us
                  that tradition is not static—it evolves through the hands,
                  voices, and visions of those who continue to tell its story in
                  new and meaningful ways.
                </p>
                <div className="text-decorative-line"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artists & Allies - Pawas Gupta */}
      <section className="artisan-story-section pawas-section">
        <div className="container">
          <div className="artisan-story-wrapper">
            <div className="story-icon">❖</div>
            <span className="story-label">Artists & Allies</span>
            <h2 className="story-heading">Pawas Gupta</h2>

            <div className="story-content-grid">
              <div className="story-pattern story-pattern-left">
                <div className="pattern-diamond"></div>
                <div className="pattern-dots"></div>
              </div>
              <div className="story-pattern story-pattern-right">
                <div className="pattern-diamond"></div>
                <div className="pattern-dots"></div>
              </div>

              <div className="story-photo-section">
                <div className="story-photo-wrapper">
                  <div className="carousel-container">
                    {pawasImages.map((image, index) => (
                      <div
                        key={index}
                        className={`carousel-slide ${index === pawasSlide ? "active" : ""}`}
                        style={{
                          opacity: index === pawasSlide ? 1 : 0,
                          transform:
                            index === pawasSlide ? "scale(1)" : "scale(0.95)",
                        }}
                      >
                        <img
                          src={image}
                          alt={`Pawas Gupta ${index + 1}`}
                          className="story-collage-image"
                        />
                        <div className="glow-sweep"></div>
                      </div>
                    ))}
                  </div>
                  <div className="image-outline-glow"></div>
                </div>
              </div>

              <div className="story-text-content">
                <div className="text-decorative-accent"></div>
                <p className="story-paragraph story-tagline">
                  A meeting of rhythm, roots and reinvention.
                </p>
                <p className="story-paragraph">
                  Some collaborations are born out of a shared appreciation for
                  creativity. Others emerge from the natural coming together of
                  different worlds. Our collaboration with Pawas Gupta is a
                  little of both.
                </p>
                <p className="story-paragraph">
                  Based in Berlin, Pawas is a DJ, electronic music producer and
                  sound artist. His relationship with music began early. Growing
                  up in a musical household, he learnt the tabla as a child and
                  would occasionally accompany his father, a sitar player, on
                  stage. It was an introduction to rhythm that would stay with
                  him, even as his musical interests took him in a different
                  direction.
                </p>
                <p className="story-paragraph">
                  He started DJing in India at 17 and moved to Europe in 2004.
                  Eventually making Berlin his home, he found himself immersed
                  in its electronic music culture. Over the years, his work has
                  taken him from DJing and music production to A&R and curating
                  electronic music for Berlin's FluxFM.
                </p>

                <h3 className="story-subheading">The collaboration</h3>
                <p className="story-paragraph">
                  Music has been one of the ways Pawas and Khaddar have come
                  together. He has mixed and mastered our title theme song and
                  the ad film for Threads of Travancore, our collection inspired
                  by Kerala's textile heritage.
                </p>
                <p className="story-paragraph">
                  Our association also found its way onto the runway at
                  Bangalore Fashion Week, where we featured some of Pawas's
                  music as part of the show's soundtrack. It was another
                  opportunity to bring our creative worlds together, this time
                  through fashion and sound.
                </p>
                <p className="story-paragraph">
                  Sound has always been an important part of how we tell our
                  stories. While we explore ideas through textiles and design,
                  Pawas brings his own language through music. This exchange of
                  ideas across creative disciplines is what makes this
                  association particularly special.
                </p>

                <h3 className="story-subheading">
                  A little bit of Berlin, a touch of Khaddar.
                </h3>
                <p className="story-paragraph">
                  For this collaboration, we wanted to bring a little of
                  Pawas's world into something made by Khaddar.
                </p>
                <p className="story-paragraph">
                  The shirt takes inspiration from Berlin's distinctive black
                  aesthetic. We brought this idea to life using Khaddar
                  handloom, dyed with natural charcoal pigment to achieve its
                  deep black colour.
                </p>
                {showMorePawas && (
                  <>
                    <p className="story-paragraph">
                      The design is simple and minimalistic, much like Pawas's
                      personal style. After all, this collaboration is about him,
                      and we wanted the garment to reflect just that, with Pawas
                      taking centre stage.
                    </p>
                    <p className="story-paragraph">
                      What came together was a shirt that brings two influences into
                      one: Berlin's contemporary culture and India's handloom
                      traditions.
                    </p>
                    <p className="story-paragraph">
                      For us, this is what collaborations are about. They don't
                      always have to follow a brief or fit into a particular
                      category. Sometimes, they grow out of shared interests,
                      conversations and the people we enjoy creating with.
                    </p>
                    <p className="story-paragraph story-closing">
                      And this one is a little special to us.
                    </p>
                  </>
                )}
                <button
                  type="button"
                  className="story-read-more-btn"
                  onClick={() => setShowMorePawas((prev) => !prev)}
                >
                  {showMorePawas ? "Read Less" : "Read More"}
                </button>
                <div className="text-decorative-line"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="community-video">
        <div className="video-section-wrapper">
          <video
            ref={videoRef}
            className="community-video-element"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/11355806-uhd_3840_2160_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay-content">
            <p className="video-quote-community">
              "Tradition is a living force." — Rabindranath Tagore
            </p>
          </div>
        </div>
      </section>

      <section className="community-intro">
        <div className="container">
          <div className="intro-content">
            <div className="section-icon">❖</div>
            <span className="section-label">Join Our Community</span>
            <h2 className="section-heading">Building Together</h2>
            <p className="body-text intro-text">
              At Khaddar, we believe that fashion is a collaborative art. Our
              community initiatives and collaborations bring together artisans,
              designers, and cultural enthusiasts to create something
              meaningful. Through these partnerships, we aim to preserve
              traditional crafts, support local communities, and inspire new
              generations to appreciate the beauty of handcrafted excellence.
            </p>
          </div>
        </div>
      </section>

      <section className="community-cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-heading">JOIN OUR COMMUNITY</h2>
            <p className="cta-text">
              Interested in collaborating with us? We'd love to hear from
              artisans, designers, and organizations passionate about
              sustainable fashion and traditional crafts.
            </p>
            <button onClick={handleOpenModal} className="cta-button">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div className="community-modal-overlay" onClick={handleCloseModal}>
          <div className="community-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="community-modal-close"
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <h2 className="community-modal-title">Join our community</h2>
            <p className="community-modal-text">
              Be part of our mission to preserve traditional craftsmanship and
              support sustainable fashion.
            </p>
            <form className="community-modal-form" onSubmit={handleSubmit}>
              <div className="community-modal-input-wrapper">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="community-modal-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <button type="submit" className="community-modal-button">
                Join
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community2;