import React, { useEffect, useState } from "react";
import "./App.css";

export default function VersionLabel() {
  const [version, setVersion] = useState(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    fetch("/bahmni_config/openmrs/apps/custom/version.json")
      .then((res) => res.json())
      .then((data) => setVersion(data))
      .catch(() => setVersion({ version: "unknown" }));
  }, []);

  if (!version) return null;

  return (
    <div className="version-container">
      <div
        className="version-label"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <b className="version-text">Version Update: </b>
        {version.day}-{version.month}-{version.year}
      </div>

      {hover && version.releaseNotes && (
        <div className="version-popup">
          <div className="popup-title">Release Notes</div>
          <ul className="popup-list">
            {version.releaseNotes.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}