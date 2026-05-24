interface SetStartDateModalProps {
  open: boolean;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
  saving: boolean;
}

export function SetStartDateModal({
  open,
  value,
  onChange,
  onClose,
  onSave,
  saving,
}: SetStartDateModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <h2>Set start date</h2>
        <p className="muted">Choose when your current streak began.</p>
        <input
          type="date"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="date-input"
        />
        <div className="modal-actions">
          <button type="button" className="btn secondary" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={onSave} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
