import React, { useEffect } from 'react';
import SeatMap from './components/SeatMap';
import BookingSummary from './components/BookingSummary';
import Modal from './components/Modal';
import { useSeats } from './hooks/useSeats';
import './App.css'; // Keep for global styles
import styles from './App.module.css';

function App() {
  const {
    seats,
    selectedSeats,
    selectedCount,
    errorMessage,
    modal,
    closeModal,
    MAX_SELECTIONS,
    handleSelect,
    handleDeselect,
    handleResetAll,
    handleCancelSelection,
    handleConfirmBooking,
  } = useSeats();

  useEffect(() => {
    // Add horizontal scroll listener to the seat panel for desktop view
    const onWheel = (e) => {
      // Only apply horizontal scroll on desktop (width > 1024px)
      if (window.innerWidth > 1024 && e.deltaY !== 0) {
        // Query by substring because classes are hashed now in modules
        const seatPanel = document.querySelector(`[class*="seatPanel"]`);
        if (seatPanel) {
          if (e.target.closest(`[class*="summaryPanel"]`)) return;

          seatPanel.scrollLeft += (e.deltaY + e.deltaX);
          e.preventDefault();
        }
      }
    };

    // Attach to window so anywhere on the screen scrolls the airplane natively
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <div className={styles.neoApp}>
      <nav className={styles.neoNavbar}>
        <div className={styles.navBrand}>
          <h1>AERO-SEAT</h1>
        </div>
        <div className={styles.navLegend}>
          <div className={styles.legendItem}><span className={`${styles.legendBox} ${styles.available}`}></span> AVAILABLE</div>
          <div className={styles.legendItem}><span className={`${styles.legendBox} ${styles.selected}`}></span> SELECTED</div>
          <div className={styles.legendItem}><span className={`${styles.legendBox} ${styles.reserved}`}></span> RESERVED</div>
          <div className={styles.legendItem}><span className={`${styles.legendBox} ${styles.occupied}`}></span> OCCUPIED</div>
        </div>
      </nav>

      <main className={styles.neoMain}>
        <div className={styles.seatPanel}>
          <SeatMap
            seats={seats}
            onSelect={handleSelect}
            onDeselect={handleDeselect}
            maxSelections={MAX_SELECTIONS}
            selectedCount={selectedCount}
          />
        </div>

        <div className={styles.summaryPanel}>
          <BookingSummary
            selectedSeats={selectedSeats}
            onConfirm={handleConfirmBooking}
            onCancel={handleCancelSelection}
            onResetAll={handleResetAll}
            maxSelections={MAX_SELECTIONS}
          />

          {errorMessage && (
            <div className={styles.neoError}>
              <span className="error-icon">⚠️</span>
              {errorMessage}
            </div>
          )}
        </div>
      </main>

      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        onConfirm={modal.onConfirm}
        onCancel={closeModal}
        type={modal.type}
      />
    </div>
  );
}

export default App;