import React from "react";

function ConfirmationModal({ title, message, onCancel, onConfirm }) {
  return (
    <div className="modal-background">
      <div className="confirmation-modal">
        <div className="modal-gold-symbol">!</div>

        <h2>{title}</h2>
        <p>{message}</p>

        <div className="confirmation-buttons">
          <button type="button" className="cancel-button" onClick={onCancel}>
            Cancel
          </button>

          <button type="button" className="confirm-button" onClick={onConfirm}>
            Yes, Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
