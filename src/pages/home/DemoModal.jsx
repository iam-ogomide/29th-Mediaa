// "Watch Demo" dialog. Replace the paragraph with your video embed when it is ready.
export default function DemoModal({ open, onClose, closeRef }) {
  return (
    <div
      className={`demo-modal${open ? ' open' : ''}`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-title"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="modal-panel">
        <button className="modal-close" type="button" aria-label="Close demo" ref={closeRef} onClick={onClose}>×</button>
        <span className="modal-play">▶</span>
        <h2 id="demo-title">29th Media showreel</h2>
        <p>Connect your demo video here. Replace this panel with your video embed when it is ready.</p>
      </div>
    </div>
  );
}
