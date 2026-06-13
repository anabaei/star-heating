import Link from 'next/link';
import Footer from '../components/Footer';

function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} width="24" height="24" />
    </svg>
  );
}

export const metadata = {
  title: 'Services | Star Heating & Cooling',
  description: 'Installation, repair, and maintenance for all heating and cooling systems — serving every major brand across Metro Vancouver.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-label">Our Services</div>
        <h1>Every HVAC service under one roof</h1>
        <p>Installation, repair, and maintenance for all heating and cooling systems &mdash; serving every major brand across Metro Vancouver.</p>
      </section>

      <section className="services-full">
        {/* Furnace */}
        <div className="service-full-card">
          <div className="service-visual warm">
            <svg viewBox="0 0 24 24" style={{ width: 96, height: 96 }} aria-hidden="true">
              <use href="#i-flame" width="24" height="24" />
            </svg>
          </div>
          <div className="service-info">
            <h3><Icon id="i-flame" className="icon" /> Furnace</h3>
            <p>Keep your home warm and energy-efficient with comprehensive furnace services. From high-efficiency installations to emergency midnight repairs, our certified technicians handle all furnace makes and models.</p>
            <ul className="service-list">
              <li><Icon id="i-check" className="icon" /> New furnace installation (all brands)</li>
              <li><Icon id="i-check" className="icon" /> Emergency repair &mdash; same-day available</li>
              <li><Icon id="i-check" className="icon" /> Annual tune-ups &amp; safety inspections</li>
              <li><Icon id="i-check" className="icon" /> Filter replacement &amp; airflow optimization</li>
              <li><Icon id="i-check" className="icon" /> Gas line inspection &amp; certification</li>
            </ul>
            <Link href="/contact" className="btn-primary">
              Book Furnace Service <Icon id="i-arrow" className="icon" />
            </Link>
          </div>
        </div>

        {/* Boiler */}
        <div className="service-full-card reverse">
          <div className="service-visual warm">
            <svg viewBox="0 0 24 24" style={{ width: 96, height: 96 }} aria-hidden="true">
              <use href="#i-droplet" width="24" height="24" />
            </svg>
          </div>
          <div className="service-info">
            <h3>
              <Icon id="i-droplet" className="icon" /> Boiler{' '}
              <span className="badge-promo"><Icon id="i-tag" className="icon-sm" /> 10% OFF</span>
            </h3>
            <p>Reliable hot water and hydronic heating for your home. We specialize in boiler installations and urgent repairs &mdash; often completing jobs the same day you call.</p>
            <ul className="service-list">
              <li><Icon id="i-check" className="icon" /> Boiler installation &amp; replacement</li>
              <li><Icon id="i-check" className="icon" /> Emergency boiler repair</li>
              <li><Icon id="i-check" className="icon" /> Water heater services &mdash; 10% off right now</li>
              <li><Icon id="i-check" className="icon" /> Hydronic radiant floor heating</li>
              <li><Icon id="i-check" className="icon" /> Pressure relief valve testing</li>
            </ul>
            <Link href="/contact" className="btn-primary">
              Claim Your 10% Discount <Icon id="i-arrow" className="icon" />
            </Link>
          </div>
        </div>

        {/* Air Conditioner */}
        <div className="service-full-card">
          <div className="service-visual cool">
            <svg viewBox="0 0 24 24" style={{ width: 96, height: 96 }} aria-hidden="true">
              <use href="#i-snow" width="24" height="24" />
            </svg>
          </div>
          <div className="service-info">
            <h3><Icon id="i-snow" className="icon" /> Air Conditioner</h3>
            <p>Stay cool during Vancouver&apos;s summer heat. We install, service, and repair all types of air conditioning systems &mdash; from central A/C to ductless mini-splits.</p>
            <ul className="service-list">
              <li><Icon id="i-check" className="icon" /> Central A/C installation &amp; replacement</li>
              <li><Icon id="i-check" className="icon" /> Ductless mini-split systems</li>
              <li><Icon id="i-check" className="icon" /> Seasonal A/C tune-ups</li>
              <li><Icon id="i-check" className="icon" /> Refrigerant recharge &amp; leak repair</li>
              <li><Icon id="i-check" className="icon" /> Smart thermostat upgrades</li>
            </ul>
            <Link href="/contact" className="btn-primary">
              Book A/C Service <Icon id="i-arrow" className="icon" />
            </Link>
          </div>
        </div>

        {/* Heat Pump */}
        <div className="service-full-card reverse">
          <div className="service-visual cool">
            <svg viewBox="0 0 24 24" style={{ width: 96, height: 96 }} aria-hidden="true">
              <use href="#i-cycle" width="24" height="24" />
            </svg>
          </div>
          <div className="service-info">
            <h3><Icon id="i-cycle" className="icon" /> Heat Pump</h3>
            <p>The most energy-efficient solution for year-round comfort. One system heats in winter and cools in summer &mdash; and can dramatically reduce your energy bills.</p>
            <ul className="service-list">
              <li><Icon id="i-check" className="icon" /> Heat pump installation &amp; sizing</li>
              <li><Icon id="i-check" className="icon" /> Ducted &amp; ductless heat pumps</li>
              <li><Icon id="i-check" className="icon" /> Cold-climate heat pump specialists</li>
              <li><Icon id="i-check" className="icon" /> Heat pump repair &amp; diagnostics</li>
              <li><Icon id="i-check" className="icon" /> BC Hydro rebate assistance</li>
            </ul>
            <Link href="/contact" className="btn-primary">
              Explore Heat Pumps <Icon id="i-arrow" className="icon" />
            </Link>
          </div>
        </div>

        {/* Heater */}
        <div className="service-full-card">
          <div className="service-visual warm">
            <svg viewBox="0 0 24 24" style={{ width: 96, height: 96 }} aria-hidden="true">
              <use href="#i-therm" width="24" height="24" />
            </svg>
          </div>
          <div className="service-info">
            <h3><Icon id="i-therm" className="icon" /> Heater</h3>
            <p>Need extra warmth for a garage, workshop, or a chilly room your main system doesn&apos;t quite reach? We install and service standalone heating for targeted, supplemental comfort.</p>
            <ul className="service-list">
              <li><Icon id="i-check" className="icon" /> Garage &amp; shop unit heater installation</li>
              <li><Icon id="i-check" className="icon" /> Electric baseboard heater install &amp; repair</li>
              <li><Icon id="i-check" className="icon" /> Infrared &amp; radiant panel heaters</li>
              <li><Icon id="i-check" className="icon" /> Wall-mounted heater installation</li>
              <li><Icon id="i-check" className="icon" /> Heater repair, replacement &amp; safety checks</li>
            </ul>
            <Link href="/contact" className="btn-primary">
              Book Heater Service <Icon id="i-arrow" className="icon" />
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="inner">
          <h2>Not sure what you need?</h2>
          <p>Call us and we&apos;ll diagnose the problem for free &mdash; no obligation.</p>
          <a href="tel:6043546122" className="btn-white">
            <Icon id="i-phone" className="icon" /> Call 604-354-6122
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
