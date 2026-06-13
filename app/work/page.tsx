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
  title: 'Our Work | Star Heating & Cooling',
  description: 'Real jobs, real results — recent installations and repairs across Metro Vancouver.',
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-label">Our Work</div>
        <h1>Real jobs. Real results.</h1>
        <p>A look at recent installations and repairs across Metro Vancouver &mdash; one project from each of our service lines, plus an emergency call-out.</p>
      </section>

      <section className="services-strip">
        <div className="section-label"><Icon id="i-wrench" className="icon-sm" /> Project Gallery</div>
        <div className="section-title">Recent installations &amp; repairs</div>
        <div className="section-sub">A sample of the work our technicians complete every week &mdash; from full system replacements to same-day emergency fixes.</div>
        <div className="work-grid">
          <div className="work-card">
            <div className="work-visual warm">
              <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }} aria-hidden="true">
                <use href="#i-flame" width="24" height="24" />
              </svg>
            </div>
            <div className="work-body">
              <div className="work-tag">Furnace</div>
              <h3>High-Efficiency Furnace Replacement</h3>
              <p className="desc">Replaced an aging mid-efficiency furnace with a modern high-efficiency unit, improving comfort and lowering monthly gas bills.</p>
              <div className="work-location"><Icon id="i-pin" className="icon-sm" /> Burnaby, BC</div>
            </div>
          </div>

          <div className="work-card">
            <div className="work-visual warm">
              <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }} aria-hidden="true">
                <use href="#i-droplet" width="24" height="24" />
              </svg>
            </div>
            <div className="work-body">
              <div className="work-tag">Boiler</div>
              <h3>Combi Boiler Install + Radiant Heat</h3>
              <p className="desc">Installed a new combi boiler feeding both domestic hot water and an existing radiant floor loop for even, whisper-quiet heat.</p>
              <div className="work-location"><Icon id="i-pin" className="icon-sm" /> North Vancouver, BC</div>
            </div>
          </div>

          <div className="work-card">
            <div className="work-visual cool">
              <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }} aria-hidden="true">
                <use href="#i-snow" width="24" height="24" />
              </svg>
            </div>
            <div className="work-body">
              <div className="work-tag">Air Conditioner</div>
              <h3>Central A/C for a 3-Bedroom Home</h3>
              <p className="desc">Added central air conditioning to a home that previously relied on window units, with new duct tie-ins and a smart thermostat.</p>
              <div className="work-location"><Icon id="i-pin" className="icon-sm" /> Vancouver, BC</div>
            </div>
          </div>

          <div className="work-card">
            <div className="work-visual cool">
              <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }} aria-hidden="true">
                <use href="#i-cycle" width="24" height="24" />
              </svg>
            </div>
            <div className="work-body">
              <div className="work-tag">Heat Pump</div>
              <h3>Cold-Climate Heat Pump Conversion</h3>
              <p className="desc">Converted an oil furnace to a cold-climate heat pump system, cutting heating costs while keeping reliable backup heat for deep freezes.</p>
              <div className="work-location"><Icon id="i-pin" className="icon-sm" /> Surrey, BC</div>
            </div>
          </div>

          <div className="work-card">
            <div className="work-visual warm">
              <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }} aria-hidden="true">
                <use href="#i-therm" width="24" height="24" />
              </svg>
            </div>
            <div className="work-body">
              <div className="work-tag">Heater</div>
              <h3>Garage Unit Heater Installation</h3>
              <p className="desc">Installed a ceiling-mounted gas unit heater to bring a detached garage workshop up to a comfortable working temperature.</p>
              <div className="work-location"><Icon id="i-pin" className="icon-sm" /> Coquitlam, BC</div>
            </div>
          </div>

          <div className="work-card">
            <div className="work-visual neutral">
              <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }} aria-hidden="true">
                <use href="#i-wrench" width="24" height="24" />
              </svg>
            </div>
            <div className="work-body">
              <div className="work-tag">Emergency Repair</div>
              <h3>Same-Day Furnace Repair in a Winter Storm</h3>
              <p className="desc">Diagnosed and fixed a failed ignitor during a cold snap, restoring heat to the home within hours of the call.</p>
              <div className="work-location"><Icon id="i-pin" className="icon-sm" /> Langley, BC</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="inner">
          <h2>Want results like these?</h2>
          <p>Get in touch for a free, no-pressure quote on your project.</p>
          <Link href="/contact" className="btn-white">
            <Icon id="i-arrow" className="icon" /> Request a Quote
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
