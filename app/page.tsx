import Link from 'next/link';
import Footer from './components/Footer';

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

export default function HomePage() {
  return (
    <>
      {/* Promo Banner */}
      <div className="promo-banner">
        <span className="promo-pill">
          <Icon id="i-tag" className="icon-sm" /> LIMITED TIME
        </span>
        <p><strong>10% OFF</strong> Boiler Repairs, Installation &amp; Water Heater Services</p>
        <Link href="/contact" className="link">
          Book now <Icon id="i-arrow" className="icon-sm" />
        </Link>
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="dot" />
              Burnaby&apos;s #1 Rated HVAC Company
            </div>
            <h1>Your <em>comfort</em>,<br />our expertise.</h1>
            <p>Fast, reliable heating &amp; cooling across Burnaby, Vancouver, Surrey, Coquitlam and beyond &mdash; expert installs, repairs and maintenance, backed by 24/7 emergency support.</p>
            <div className="hero-actions">
              <Link href="/contact" className="btn-primary">
                Get a Free Quote <Icon id="i-arrow" className="icon" />
              </Link>
              <Link href="/services" className="btn-secondary">
                View All Services
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="num">6<span>+</span></div>
                <div className="label">Years in Business</div>
              </div>
              <div className="stat-item">
                <div className="num">500<span>+</span></div>
                <div className="label">Jobs Completed</div>
              </div>
              <div className="stat-item">
                <div className="num"><Icon id="i-star" className="icon" />5.0</div>
                <div className="label">Google Rating</div>
              </div>
              <div className="stat-item">
                <div className="num">24<span>/7</span></div>
                <div className="label">Emergency Support</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-card">
              <div className="dashboard-header">
                <span className="status-dot" /> All systems running
              </div>
              <div className="dashboard-readout">
                <Icon id="i-therm" className="icon-xl" />
                <div className="dashboard-temp">22<span>&deg;C</span></div>
              </div>
              <div className="dashboard-sub">Living room &middot; Heating to target</div>
              <div className="dashboard-modes">
                <div className="mode-pill active"><Icon id="i-flame" className="icon" />Heat</div>
                <div className="mode-pill"><Icon id="i-snow" className="icon" />Cool</div>
                <div className="mode-pill"><Icon id="i-cycle" className="icon" />Auto</div>
              </div>
              <div className="dashboard-footer">
                <Icon id="i-wrench" className="icon" /> Next tune-up due: Oct 2026
              </div>
              <Link href="/contact" className="dashboard-link">
                <Icon id="i-arrow" className="icon-sm" /> Schedule maintenance
              </Link>
            </div>
            <div className="chip chip-rating">
              <Icon id="i-star" className="icon" /> 5.0 &middot; 7 reviews
            </div>
            <div className="chip chip-emergency">
              <Icon id="i-bolt" className="icon" /> 24/7 emergency line
            </div>
          </div>
        </div>
      </section>

      {/* Services Strip */}
      <section className="services-strip">
        <div className="section-label"><Icon id="i-wrench" className="icon-sm" /> What We Do</div>
        <div className="section-title">Complete HVAC Solutions</div>
        <div className="section-sub">From furnace installs to emergency A/C repair &mdash; we handle every part of your home&apos;s climate control, hot or cold.</div>
        <div className="services-grid">
          <Link href="/services" className="service-card">
            <div className="service-icon warm"><Icon id="i-flame" className="icon-lg" /></div>
            <h3>Furnace</h3>
            <p>High-efficiency furnace installation, tune-ups, and emergency repairs to keep you warm all winter.</p>
            <div className="service-tags"><span className="tag">Install</span><span className="tag">Repair</span><span className="tag">Maintenance</span></div>
          </Link>
          <Link href="/services" className="service-card">
            <div className="service-icon warm"><Icon id="i-droplet" className="icon-lg" /></div>
            <h3>Boiler</h3>
            <p>Boiler installation, servicing, and urgent repairs &mdash; with 10% off boiler and water heater services right now.</p>
            <div className="service-tags"><span className="tag">Install</span><span className="tag">Repair</span><span className="badge-promo"><Icon id="i-tag" className="icon-sm" /> 10% OFF</span></div>
          </Link>
          <Link href="/services" className="service-card">
            <div className="service-icon cool"><Icon id="i-snow" className="icon-lg" /></div>
            <h3>Air Conditioner</h3>
            <p>Stay cool all summer with A/C installation and fast repair service for all major brands.</p>
            <div className="service-tags"><span className="tag">Install</span><span className="tag">Repair</span><span className="tag">All Brands</span></div>
          </Link>
          <Link href="/services" className="service-card">
            <div className="service-icon cool"><Icon id="i-cycle" className="icon-lg" /></div>
            <h3>Heat Pump</h3>
            <p>Energy-efficient heat pumps that heat in winter and cool in summer &mdash; one system, year-round comfort.</p>
            <div className="service-tags"><span className="tag">Install</span><span className="tag">Repair</span><span className="tag">Energy-Efficient</span></div>
          </Link>
          <Link href="/services" className="service-card">
            <div className="service-icon warm"><Icon id="i-therm" className="icon-lg" /></div>
            <h3>Heater</h3>
            <p>Garage, shop and supplemental heating &mdash; unit heaters, baseboards, and radiant panels installed and repaired.</p>
            <div className="service-tags"><span className="tag">Install</span><span className="tag">Repair</span><span className="tag">Supplemental Heat</span></div>
          </Link>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us">
        <div className="section-label">Why Star H&amp;C</div>
        <div className="section-title">What makes us different</div>
        <div className="section-sub">We&apos;re a local Burnaby company built on trust &mdash; not a faceless franchise.</div>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon"><Icon id="i-wrench" className="icon-lg" /></div>
            <h3>Certified Technicians</h3>
            <p>Fully certified, with years of hands-on experience across every HVAC system and brand we work on.</p>
          </div>
          <div className="why-card">
            <div className="why-icon alt"><Icon id="i-tag" className="icon-lg" /></div>
            <h3>Transparent Pricing</h3>
            <p>No hidden fees. We quote upfront and stick to it &mdash; you&apos;ll never be surprised by your bill.</p>
          </div>
          <div className="why-card">
            <div className="why-icon"><Icon id="i-bolt" className="icon-lg" /></div>
            <h3>24/7 Emergency Service</h3>
            <p>Heating fails at midnight in January? We&apos;re available around the clock for urgent repairs.</p>
          </div>
          <div className="why-card">
            <div className="why-icon alt"><Icon id="i-star" className="icon-lg" /></div>
            <h3>5-Star Rated on Google</h3>
            <p>Real reviews from real homeowners across Burnaby, Surrey and Vancouver &mdash; see for yourself below.</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews">
        <div className="section-label"><Icon id="i-star" className="icon-sm" /> Testimonials</div>
        <div className="section-title">What our customers say</div>
        <div className="trust-strip">
          <span className="stars-row"><Stars /></span>
          <span>5.0 rating</span>
          <span className="sep">&middot;</span>
          <span className="verified"><Icon id="i-checkc" className="icon-sm" /> Verified on Google &middot; 7 reviews</span>
        </div>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="stars-row"><Stars /></div>
            <p>&ldquo;Have been using Star Heating for plumbing and heating issues at our house for the last 6 years. Fast, fair and excellent customer service.&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">BM</div>
              <div><div className="reviewer-name">Barry Masellis</div><div className="reviewer-date">November 2023</div></div>
            </div>
          </div>
          <div className="review-card">
            <div className="stars-row"><Stars /></div>
            <p>&ldquo;Dariush repaired and installed replacements on short notice. His professionalism and honesty were truly appreciated. Highly recommend!&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">MS</div>
              <div><div className="reviewer-name">M. S.</div><div className="reviewer-date">November 2023</div></div>
            </div>
          </div>
          <div className="review-card">
            <div className="stars-row"><Stars /></div>
            <p>&ldquo;They offered me the best price out of 5 other companies for my boiler system. Very knowledgeable staff &mdash; highly recommend!&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">MA</div>
              <div><div className="reviewer-name">Mashal Aziz</div><div className="reviewer-date">January 2023</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band">
        <div className="inner">
          <h2>Ready for a comfortable home?</h2>
          <p>Get your free no-obligation quote today &mdash; same-day service available for most repairs.</p>
          <Link href="/contact" className="btn-white">
            <Icon id="i-arrow" className="icon" /> Book a Free Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
