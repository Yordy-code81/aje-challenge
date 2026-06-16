import { createPortal } from 'react-dom';

interface ConfirmModalProps {
  show: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

export default function ConfirmModal({ show, title, message, onConfirm, onCancel, confirmText = 'Confirmar', cancelText = 'Cancelar' }: ConfirmModalProps) {
  if (!show) return null;

  const modalContent = (
    <>
      {/* Dark overlay backdrop */}
      <div className="modal-backdrop fade show" style={{ zIndex: 1040, backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(3px)' }}></div>
      
      {/* Modal Dialog */}
      <div className="modal fade show d-block" tabIndex={-1} style={{ zIndex: 1050 }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content text-bg-dark border-secondary border-opacity-50 shadow-lg rounded-4">
            <div className="modal-header border-secondary border-opacity-25 px-4 pt-4">
              <h5 className="modal-title fw-bold text-danger">{title}</h5>
              <button type="button" className="btn-close btn-close-white" onClick={onCancel} aria-label="Close"></button>
            </div>
            <div className="modal-body px-4 py-4">
              <p className="mb-0 fs-6 text-white text-opacity-75">{message}</p>
            </div>
            <div className="modal-footer border-secondary border-opacity-25 px-4 pb-4 pt-3">
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
                {cancelText}
              </button>
              <button type="button" className="btn btn-danger px-4" onClick={onConfirm}>
                {confirmText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // Usamos un Portal para "escapar" de los contenedores con overflow
  return createPortal(modalContent, document.body);
}
