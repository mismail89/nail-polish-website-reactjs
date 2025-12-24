import React, { useEffect, useState } from "react";
import "./Popup.css";
import assets from '../assets/assets'
const Popup = ({ imageUrl, onClose }) => {
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
        <img src={imageUrl} alt="Popup" className="popup-image" />
      </div>
    </div>
  );
};

const Mainpop = () => {
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Show popup automatically on page load
  useEffect(() => {
    setShowPopup(true);
  }, []);

  return (
    <div>

      {showPopup && (
        <Popup
          imageUrl={assets.pop}
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
};

export default Mainpop;
