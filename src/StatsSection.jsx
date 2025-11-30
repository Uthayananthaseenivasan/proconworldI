// src/StatsSection.jsx
const StatsSection = () => {
  return (
    <div className="stats-section" id="invest">
      <div className="stats-inner">
        {/* LEFT GREEN PANEL */}
        <div className="stats-left">
          <p className="stats-kicker">BUILD YOUR DREAM</p>

          <h2 className="stats-title">Invest Beyond Borders</h2>

          <p className="stats-body">
            From Dubai to Chennai — trusted real estate investments with
            verified developers.
            <br />
            We help you invest with clarity, confidence and expert guidance.
          </p>

          <button className="stats-btn">
            <span className="stats-btn-icon">◎</span>
            BOOK A CONSULTATION
          </button>
        </div>

        {/* RIGHT 2x2 STATS GRID */}
        <div className="stats-right">
          <div className="stat-card">
            <div className="stat-value">200+</div>
            <div className="stat-label">Completed Property Deals</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">15+</div>
            <div className="stat-label">
              Trusted Developer
              <br />
              Partnerships
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-value">120+</div>
            <div className="stat-label">
              Delivered Residential
              <br />
              &amp; Plot Units
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-value">95%</div>
            <div className="stat-label">
              Repeat &amp; Referral
              <br />
              Clients
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
