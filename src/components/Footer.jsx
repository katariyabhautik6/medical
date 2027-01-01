import React from 'react';

export default function Footer({ hub, onNavigate }) {
  return (
    <footer className="site-footer" id="grievance-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-heading">ArogyaEasy · UP Pharmacy</h3>
            <div className="footer-hub-box" id="footerHubAddress">
              {hub.address}
              <br />
              Form 20: {hub.form20} · Form 21: {hub.form21}
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Our Services</h3>
            <ul className="footer-list">
              <li><button type="button" onClick={() => onNavigate('/medicines')}>Order Medicines</button></li>
              <li><button type="button" onClick={() => onNavigate('/category/all')}>Healthcare Store</button></li>
              <li><button type="button" onClick={() => onNavigate('/lab-tests')}>Lab Tests &amp; Checkups</button></li>
              <li><button type="button" onClick={() => onNavigate('/consult')}>Doctor Consultation</button></li>
              <li><button type="button" onClick={() => onNavigate('/delivery')}>Delivery &amp; Order Tracking</button></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Featured Categories</h3>
            <ul className="footer-list">
              <li><button type="button" onClick={() => onNavigate('/category/prescription')}>Prescription (Rx)</button></li>
              <li><button type="button" onClick={() => onNavigate('/category/diabetes-cardiac')}>Diabetes &amp; Cardiac</button></li>
              <li><button type="button" onClick={() => onNavigate('/category/supplements')}>Vitamins &amp; Supplements</button></li>
              <li><button type="button" onClick={() => onNavigate('/category/personal-care')}>Personal &amp; Skin Care</button></li>
              <li><button type="button" onClick={() => onNavigate('/category/devices')}>Healthcare Devices</button></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Compliance &amp; Grievance</h3>
            <ul className="footer-list">
              <li><button type="button" onClick={() => onNavigate('/compliance')}>UP FSDA Licence &amp; Pharmacist QR</button></li>
              <li><button type="button" onClick={() => onNavigate('/offers')}>Offers &amp; Coupon Codes</button></li>
              <li>Grievance Officer: Anurag Mishra</li>
              <li>grievance.up@arogyaeasy.in · +91-522-401-8890</li>
            </ul>
          </div>
        </div>

        <div className="footer-legal-box">
          <strong>Disclaimer:</strong> Consult a doctor before taking Rx medicines. Schedule H/H1 require valid prescription verification; Schedule X is not sold online (Drugs &amp; Cosmetics Act 1940, UP FSDA, DPCO/NPPA).
        </div>

        <div className="footer-bottom">
          <span>© 2027 ArogyaEasy Healthcare Retail Pvt. Ltd. (Uttar Pradesh). All rights reserved.</span>
          <span>UP FSDA Licensed E-Pharmacy</span>
        </div>
      </div>
    </footer>
  );
}
