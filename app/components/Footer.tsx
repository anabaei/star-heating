import Link from 'next/link';

function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} width="24" height="24" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="brand-mark">
            <span className="logo-mark"><Icon id="i-star" className="icon" /></span>
            <span>Star Heating &amp; Cooling</span>
          </div>
          <p>Burnaby&apos;s trusted HVAC specialists, proudly serving Burnaby, Vancouver, Surrey, North Vancouver, Coquitlam and Langley with installs, repairs and 24/7 emergency service.</p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <Link href="/services"><Icon id="i-flame" className="icon" /> Furnace</Link>
          <Link href="/services"><Icon id="i-droplet" className="icon" /> Boiler</Link>
          <Link href="/services"><Icon id="i-snow" className="icon" /> Air Conditioner</Link>
          <Link href="/services"><Icon id="i-cycle" className="icon" /> Heat Pump</Link>
          <Link href="/services"><Icon id="i-therm" className="icon" /> Heater</Link>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/work">Our Work</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <div className="footer-contact-item">
            <Icon id="i-pin" className="icon" />
            <span>1079 Augusta Avenue, Burnaby BC V5A 2V5</span>
          </div>
          <div className="footer-contact-item">
            <Icon id="i-phone" className="icon" />
            <a href="tel:6043546122">604-354-6122</a>
          </div>
          <div className="footer-contact-item">
            <Icon id="i-mail" className="icon" />
            <a href="mailto:starheating.ca@gmail.com">starheating.ca@gmail.com</a>
          </div>
          <div className="footer-contact-item">
            <Icon id="i-clock" className="icon" />
            <span>24/7 Emergency &middot; Mon&ndash;Sat 8am&ndash;7pm</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; 2025 Star Heating &amp; Cooling Ltd. All rights reserved.</span>
        <span className="bbb"><Icon id="i-award" className="icon-sm" /> BBB Accredited Business</span>
      </div>
    </footer>
  );
}
