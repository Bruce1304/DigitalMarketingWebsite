function About() {
  return (
    <>
      {/* ABOUT HERO */}
      <section style={{ paddingBottom: "40px" }}>
        <h2>About Us</h2>
        <p className="section-desc">
          We help businesses grow, scale, and stand out in the digital world.
        </p>
      </section>

      {/* MAIN ABOUT CONTENT */}
      <section className="about">
        <h3 style={{ fontSize: "28px", marginBottom: "15px" }}>
          Who We Are
        </h3>
        <p>
          Branding Squad is a results-driven digital marketing agency focused on
          helping startups, small businesses, and growing brands build a strong
          online presence. We combine strategy, creativity, and technology to
          deliver marketing solutions that actually work.
        </p>

        <p style={{ marginTop: "15px" }}>
          From branding and website development to digital marketing campaigns,
          our goal is simple — <strong>turn ideas into impactful digital experiences</strong>.
        </p>

        <h3 style={{ fontSize: "28px", margin: "30px 0 15px" }}>
          What We Do
        </h3>

        <ul style={{ marginLeft: "20px", lineHeight: "1.9" }}>
          <li>✔ Brand Identity & Visual Design</li>
          <li>✔ SEO & Performance Marketing</li>
          <li>✔ Social Media Marketing & Ads</li>
          <li>✔ Website & Web App Development</li>
          <li>✔ Lead Generation & Growth Strategy</li>
        </ul>

        <h3 style={{ fontSize: "28px", margin: "30px 0 15px" }}>
          Why Choose Us
        </h3>

        <p>
          We don’t believe in one-size-fits-all solutions. Every business is
          different, and so is our approach. We take time to understand your
          goals, your audience, and your market — then build strategies that
          deliver measurable results.
        </p>

        <div className="services" style={{ marginTop: "30px" }}>
          <div className="card">
            <h4>🚀 Growth Focused</h4>
            <p>
              Our strategies are designed to generate leads, conversions, and
              long-term growth.
            </p>
          </div>

          <div className="card">
            <h4>🎯 Strategy First</h4>
            <p>
              We start with research and planning before execution to ensure
              maximum impact.
            </p>
          </div>

          <div className="card">
            <h4>🤝 Client Partnership</h4>
            <p>
              We work as an extension of your team, not just as a service
              provider.
            </p>
          </div>
        </div>

        <h3 style={{ fontSize: "28px", margin: "40px 0 15px" }}>
          Our Mission
        </h3>

        <p>
          To empower businesses with smart digital solutions that help them grow,
          compete, and succeed in an ever-changing digital landscape.
        </p>

        <h3 style={{ fontSize: "28px", margin: "30px 0 15px" }}>
          Let’s Build Something Great
        </h3>

        <p>
          Whether you’re launching a new business or scaling an existing one,
          Branding Squad is here to help you make your mark online.
        </p>
      </section>
    </>
  );
}

export default About;
