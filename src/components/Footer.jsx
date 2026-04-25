import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Quick Links</h3>
          <div className="links-grid">
            <ul>
              <li><a href="#">Academic Calendar</a></li>
              <li><a href="#">Canvas</a></li>
              <li><a href="#">CMU Directory</a></li>
              <li><a href="#">Consumer Information</a></li>
              <li><a href="#">Dining Services</a></li>
              <li><a href="#">Final Exams</a></li>
              <li><a href="#">Housing & Residential Education</a></li>
            </ul>
            <ul>
              <li><a href="#">HUB Forms & Documents</a></li>
              <li><a href="#">ID Cards</a></li>
              <li><a href="#">My Plaid Student</a></li>
              <li><a href="#">Office of International Education</a></li>
              <li><a href="#">Schedule of Classes</a></li>
              <li><a href="#">Stellic Degree Audit Application</a></li>
              <li><a href="#">Student Affairs</a></li>
            </ul>
            <ul>
              <li><a href="#">Student Financial Services</a></li>
              <li><a href="#">Student Privacy & FERPA</a></li>
              <li><a href="#">Summer Studies</a></li>
              <li><a href="#">Undergraduate Catalog</a></li>
              <li><a href="#">University Health Services</a></li>
              <li><a href="#">University Policies</a></li>
              <li><a href="#">University Registrar's Office</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-address">
          <p><strong>Student Information Online (SIO)</strong></p>
          <p>Office of Enrollment Management</p>
          <p>5000 Forbes Avenue</p>
          <p>Pittsburgh, PA 15213</p>
          <a href="#" style={{color: '#1e3a8a', fontWeight: 'bold', textDecoration:'none'}}>Contact Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>Legal Info</span>
        <span>www.cmu.edu</span>
        <p>&copy; 2019 Carnegie Mellon University</p>
      </div>
    </footer>
  );
}

export default Footer;