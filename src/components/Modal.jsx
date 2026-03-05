import React from 'react';
import styles from './Modal.module.css';

function Modal({ isOpen, title, message, onConfirm, onCancel, type = 'confirm' }) {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className={styles.modalActions}>
          <button className={`${styles.neoBtn} ${styles.neoBtnCancel}`} onClick={onCancel}>
            Cancel
          </button>
          <button className={`${styles.neoBtn} ${type === 'confirm' ? styles.neoBtnConfirm : ''}`} onClick={onConfirm}>
            {type === 'confirm' ? 'Confirm' : 'OK'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
