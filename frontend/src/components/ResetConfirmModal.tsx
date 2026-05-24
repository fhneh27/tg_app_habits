interface ResetConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  saving: boolean;
}

export function ResetConfirmModal({ open, onClose, onConfirm, saving }: ResetConfirmModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <h2>Reset current streak?</h2>
        <p className="muted">Your best streak will be saved.</p>
        <div className="modal-actions">
          <button type="button" className="btn secondary" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn danger" onClick={onConfirm} disabled={saving}>
            {saving ? "Resetting..." : "Reset streak"}
          </button>
        </div>
      </div>
    </div>
  );
}
