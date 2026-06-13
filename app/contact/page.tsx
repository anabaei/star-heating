'use client';

import Footer from '../components/Footer';

function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} width="24" height="24" />
    </svg>
  );
}

function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  alert("Thanks! We'll be in touch within 2 hours.\nFor urgent matters, call 604-354-6122.");
}

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-label">Contact Us</div>
        <h1>Let&apos;s get your home comfortable</h1>
        <p>Call, email, or fill out the form &mdash; we respond quickly and offer same-day service for most emergencies.</p>
      </section>

      <section className="contact-main">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Reach us directly</h2>
            <div className="contact-detail">
              <div className="detail-icon"><Icon id="i-phone" className="icon-lg" /></div>
              <div>
                <div className="detail-label">Phone</div>
                <div className="detail-value"><a href="tel:6043546122">604-354-6122</a></div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="detail-icon"><Icon id="i-mail" className="icon-lg" /></div>
              <div>
                <div className="detail-label">Email</div>
                <div className="detail-value"><a href="mailto:starheating.ca@gmail.com">starheating.ca@gmail.com</a></div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="detail-icon"><Icon id="i-pin" className="icon-lg" /></div>
              <div>
                <div className="detail-label">Address</div>
                <div className="detail-value">1079 Augusta Avenue<br />Burnaby, BC V5A 2V5</div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="detail-icon"><Icon id="i-clock" className="icon-lg" /></div>
              <div>
                <div className="detail-label">Availability</div>
                <div className="detail-value">24/7 Emergency Service<br />Mon&ndash;Sat 8am&ndash;7pm Regular</div>
              </div>
            </div>
            <div className="promo-callout">
              <div className="label"><Icon id="i-tag" className="icon-sm" /> Limited Time Offer</div>
              <div className="title">10% OFF Boiler Services</div>
              <div className="sub">Mention this offer when you call or submit the form.</div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <h2>Get a Free Quote</h2>
            <div className="sub">We&apos;ll get back to you within 2 hours. No obligations.</div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Smith" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" placeholder="604-000-0000" />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="john@email.com" />
                </div>
              </div>
              <div className="form-group">
                <label>Service Needed</label>
                <select defaultValue="">
                  <option value="" disabled>Select a service&hellip;</option>
                  <option>Furnace &mdash; Installation</option>
                  <option>Furnace &mdash; Repair</option>
                  <option>Boiler &mdash; Installation</option>
                  <option>Boiler &mdash; Repair (10% OFF)</option>
                  <option>Air Conditioner &mdash; Installation</option>
                  <option>Air Conditioner &mdash; Repair</option>
                  <option>Heat Pump &mdash; Installation</option>
                  <option>Heat Pump &mdash; Repair</option>
                  <option>Heater &mdash; Installation</option>
                  <option>Heater &mdash; Repair</option>
                  <option>Emergency Service</option>
                  <option>Maintenance / Tune-Up</option>
                </select>
              </div>
              <div className="form-group">
                <label>Your City</label>
                <select>
                  <option>Burnaby</option>
                  <option>Vancouver</option>
                  <option>Surrey</option>
                  <option>North Vancouver</option>
                  <option>Coquitlam</option>
                  <option>Langley</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message (optional)</label>
                <textarea placeholder="Tell us about your situation — age of equipment, symptoms, urgency…" />
              </div>
              <button type="submit" className="btn-submit">
                Send My Request <Icon id="i-arrow" className="icon" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="service-areas">
        <div className="section-label"><Icon id="i-pin" className="icon-sm" /> Coverage</div>
        <div className="section-title">Areas we serve</div>
        <div className="area-pills">
          {['Burnaby', 'Vancouver', 'Surrey', 'North Vancouver', 'Coquitlam', 'Langley'].map(city => (
            <div key={city} className="area-pill">
              <Icon id="i-pin" className="icon" /> {city}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
