import React from "react";
import "./DataProtectionDetails.css";

const DataProtectionDetails = () => {
  return (
    <section className="details-section">
      {/* --- Row 1: Image Left, Text Right --- */}
      <div className="details-row">
        <div className="details-image">
          {/* NOTE: Adjust path as necessary. Assuming '/img2.png' is correct based on previous context. */}
          <img
            src="/img2.png" 
            alt="Data Display"
          />
          <p className="caption">
            Simplified Data Display for Easy Access and Understanding
          </p>
        </div>
        <div className="details-text">
          <h2>Efficient, Cost-Effective Data Protection Made Easy</h2>
          <p>
            Asif Firewall offers flexible backup options, including physical and
            virtual solutions, with no hidden fees. Each Asif Firewall Backup
            subscription includes the appliance with local storage, software,
            and support, along with optional cloud storage, a 4-year hardware
            refresh, and our Instant Replacement service.
          </p>
          <p>Choose the deployment that works best for your environment:</p>
          <ul>
            <li>**Reliable Backup Appliance from Asif Firewall**</li>
            <li>**Virtual Backup Solution from Asif Firewall**</li>
          </ul>
        </div>
      </div>

      {/* --- Row 2: Text Left, Image Right (using 'reverse') --- */}
      <div className="details-row">
        <div className="details-text">
          <h2>Effortless Data Replication in the Cloud or On-Premises</h2>
          <p>
            User error, malicious deletion, natural disasters, and cyberattacks
            can all threaten your data and, ultimately, your business. Asif
            Firewall can securely back up and recover data, including files
            located in both physical and virtual environments, such as:
          </p>
          <ul>
            <li>**VMware vSphere and Microsoft Hyper-V**</li>
            <li>
              **Microsoft Windows, Linux, MacOS, SQL data, and Microsoft Exchange**
            </li>
            <li>**Network-attached storage**</li>
          </ul>
        </div>

        <div className="details-image">
          {/* NOTE: Adjust path as necessary. Assuming '/img2.png' is correct based on previous context. */}
          <img
            src="/img2.png" 
            alt="Data Safe"
          />
          <p className="caption">Keep Your Most Valuable Data Safe</p>
        </div>
      </div>

      {/* --- Row 3: 24h Graphic Left, Text Right --- */}
      <div className="details-row">
        <div className="details-image support-graphic">
          <img
            src="/Rectangle 2395.png" // Path to your 24h clock image
            alt="24 hour support graphic"
            className="clock-image"
          />
          <p className="caption">
            Get uninterrupted, expert support from our in-house engineers,
            with no phone trees, around the clock.
          </p>
        </div>

        <div className="details-text">
          <h2>Asif Firewall: The Trusted Choice for Cyber Protection</h2>
          <p>
            User error, malicious deletion, natural disasters, and cyberattacks
            can all threaten your data and, ultimately, your business. Asif
            Firewall can securely back up and recover data, including files
            located in both physical and virtual environments, such as:
          </p>
          <ul>
            <li>
              **Asif Firewall Cloud-to-Cloud Backup**. Safeguard your Microsoft 365
              environment, including emails, attachments, calendars, contacts,
              tasks, as well as Teams, SharePoint Online, OneDrive, OneNote, and
              Entra ID.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DataProtectionDetails;