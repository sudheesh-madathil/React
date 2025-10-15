import React from "react";
import "./DataOverview.css";

const DataOverview = () => {
  return (
    <section className="overview-section">
      {/* Navigation Tabs */}
      <div className="overview-tabs">
        <ul>
          <li className="active">Overview</li>
          <li>Features</li>
          <li>Models</li>
          <li>FAQs</li>
        </ul>
      </div>

      <div className="overview-content">
        <p className="overview-description">
          Asif Firewall Backup provides businesses with a flexible, reliable, and
          cost-effective solution for data backup and restoration. Deployable as
          a physical or virtual appliance on-premises, Asif Firewall Backup
          serves as a backup target for data from various sources, including
          servers, virtual machines, databases, and applications.
        </p>

        {/* 3-Column Feature Section */}
        <div className="overview-columns">
          <div className="feature-col">
            <h3>Reliable ransomware safeguard, ensuring quick recovery</h3>
            <p>
              Don’t let criminals hold your data hostage. With Asif Firewall,
              data recovery is straightforward—eliminate the malware, delete
              attacker-encrypted files, and restore a secure copy of your
              valuable data.
            </p>
          </div>
          <div className="feature-col">
            <h3>Affordable and user-friendly data protection</h3>
            <p>
              Simple to configure and manage, Asif Firewall Backup is a secure,
              all-in-one solution that provides total peace of mind. With a
              capacity-based, all-inclusive subscription model, you pay only for
              the protection you need today—avoiding large upfront hardware
              costs.
            </p>
          </div>
          <div className="feature-col">
            <h3>Flexible on-premises and cloud replication</h3>
            <p>
              With cloud-based subscriptions, Asif Firewall Backup securely backs
              up and recovers data across virtual and physical environments.
            </p>
          </div>
        </div>

        {/* Ransomware Defense - TWO COLUMN LAYOUT */}
        <div className="ransomware-section">
          <div className="ransomware-left">
            <h2>Secure Your Data with Advanced Ransomware Defense</h2>
            <p>
              Most cybersecurity experts agree that the top priority in ransomware
              protection is the ability to recover from an attack with a secure
              backup. Asif Firewall Backup’s ransomware protection features include:
            </p>
            <ul>
              <li>**Irreversible Data Backups**</li>
              <li>**Multi-Layered Login Protection**</li>
              <li>**End-to-End Data Protection**</li>
              <li>**Role-Defined Access Security**</li>
              <li>**Block Unauthorized Network Sharing**</li>
            </ul>
          </div>

          <div className="ransomware-right">
            <div className="overview-image">
              {/* NOTE: You should ensure 'img2.png' is placed in your public folder or adjust the path */}
              <img
                src="/img2.png" 
                alt="Dashboard Preview"
              />
              <p className="caption">
                Streamlined Interface for Quick and Simple Data Restoration
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataOverview;