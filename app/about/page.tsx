import Link from 'next/link';
import Footer from '../components/Footer';

function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} width="24" height="24" />
    </svg>
  );
}

function Stars() {
  return (
    <>
      <Icon id="i-star" className="icon-sm" />
      <Icon id="i-star" className="icon-sm" />
      <Icon id="i-star" className="icon-sm" />
      <Icon id="i-star" className="icon-sm" />
      <Icon id="i-star" className="icon-sm" />
    </>
  );
}

export const metadata = {
  title: 'About Us | Star Heating & Cooling',
  description: "Burnaby's trusted HVAC partner — founded on a passion for excellence and customer satisfaction.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-label">About Us</div>
        <h1>Burnaby&apos;s trusted HVAC partner</h1>
        <p>Founded on a passion for excellence and customer satisfaction, we&apos;ve built a reputation for reliability and honest work across Metro Vancouver.</p>
      </section>

      <section className="about-content">
        <div className="about-grid">
          <div className="about-text">
            <h2>Who we are</h2>
            <p>At Star Heating &amp; Cooling, we&apos;re dedicated to enhancing your home&apos;s comfort with top-tier heating and cooling solutions. Our team of certified technicians brings years of experience to every job &mdash; from routine maintenance to complex emergency repairs.</p>
            <p>We understand that HVAC systems are critical to your home&apos;s comfort and energy efficiency, which is why we prioritize precision in every installation, repair, and maintenance task.</p>
            <p>Our goal is to provide reliable, efficient, and cost-effective solutions that enhance your living environment and your overall satisfaction across Burnaby, Vancouver, Surrey, North Vancouver, Coquitlam, and Langley.</p>
            <div className="bbb-badge">
              <div className="award-icon"><Icon id="i-award" className="icon-lg" /></div>
              <div>
                <strong>BBB Accredited Business</strong>
                <span className="text">We meet BBB&apos;s high standards of trust</span>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="value-item">
              <div className="value-icon"><Icon id="i-shield" className="icon-lg" /></div>
              <div>
                <h4>Our Mission</h4>
                <p>To deliver unparalleled comfort through top-quality heating and cooling solutions &mdash; ensuring your home stays a haven regardless of the weather outside.</p>
              </div>
            </div>
            <div className="value-item">
              <div className="value-icon"><Icon id="i-wrench" className="icon-lg" /></div>
              <div>
                <h4>Our Expertise</h4>
                <p>Certified technicians adept at handling traditional furnaces, air conditioners, heat pumps, boilers, and advanced energy-efficient models.</p>
              </div>
            </div>
            <div className="value-item">
              <div className="value-icon"><Icon id="i-checkc" className="icon-lg" /></div>
              <div>
                <h4>Our Promise</h4>
                <p>Transparent communication, competitive pricing, and 24/7 emergency support &mdash; every single time.</p>
              </div>
            </div>
            <div className="value-item">
              <div className="value-icon"><Icon id="i-pin" className="icon-lg" /></div>
              <div>
                <h4>Service Areas</h4>
                <p>Burnaby, Vancouver, Surrey, North Vancouver, Coquitlam, and Langley.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reviews" style={{ background: 'var(--gray-50)' }}>
        <div className="section-label"><Icon id="i-star" className="icon-sm" /> Reviews</div>
        <div className="section-title">What homeowners say</div>
        <div className="reviews-grid">
          <div className="review-card" style={{ background: 'var(--white)' }}>
            <div className="stars-row"><Stars /></div>
            <p>&ldquo;Very professional and experienced. Dariush was very informative and clearly knows his stuff. Excellent service.&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">AN</div>
              <div><div className="reviewer-name">Amir Nabaei</div><div className="reviewer-date">February 2020</div></div>
            </div>
          </div>
          <div className="review-card" style={{ background: 'var(--white)' }}>
            <div className="stars-row"><Stars /></div>
            <p>&ldquo;Phenomenal company &mdash; very professional, and their prices are reasonable. I highly recommend them to anyone who needs HVAC services.&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">PP</div>
              <div><div className="reviewer-name">Pouyan Pirouzi</div><div className="reviewer-date">May 2023</div></div>
            </div>
          </div>
          <div className="review-card" style={{ background: 'var(--white)' }}>
            <div className="stars-row"><Stars /></div>
            <p>&ldquo;I would definitely recommend Star Heating to family and friends. Professional, knowledgeable, and confidently answered all of my questions.&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">VI</div>
              <div><div className="reviewer-name">Vladimir Ivanov</div><div className="reviewer-date">January 2023</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="inner">
          <h2>Let&apos;s work together</h2>
          <p>Contact us today for a free consultation and a no-pressure quote.</p>
          <Link href="/contact" className="btn-white">
            <Icon id="i-arrow" className="icon" /> Get a Free Quote
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
