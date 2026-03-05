import React from 'react';
import styles from './BookingSummary.module.css';

function BookingSummary({ selectedSeats, onConfirm, onCancel, onResetAll, maxSelections }) {
  const selectedSeatList = selectedSeats.filter(seat => seat.status === 'selected');
  const totalPrice = selectedSeatList.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className={styles.neoBookingSummary}>
      <div className={styles.summaryHeader}>
        <h3>FLIGHT MANIFEST</h3>
        <span className={styles.summaryCount}>{selectedSeatList.length} / {maxSelections}</span>
      </div>

      <div className={styles.summaryContent}>
        {selectedSeatList.length > 0 ? (
          <div className={styles.selectedSeatsList}>
            {selectedSeatList.map(seat => (
              <div key={seat.id} className={styles.neoSeatTag}>
                <span className={styles.tagNumber}>{seat.number}</span>
                <span className={styles.tagPrice}>${seat.price}</span>
                <span className={styles.tagClass}>{seat.class.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.neoEmptyState}>NO SEATS SELECTED</div>
        )}

        <div className={styles.neoTotalPrice}>
          <span>TOTAL:</span>
          <strong>${totalPrice}</strong>
        </div>
      </div>

      <div className={styles.neoSummaryActions}>
        <button
          className={`${styles.neoBtn} ${styles.neoBtnCancel}`}
          onClick={onCancel}
          disabled={selectedSeatList.length === 0}
        >
          CLEAR
        </button>
        <button
          className={`${styles.neoBtn} ${styles.neoBtnConfirm}`}
          onClick={onConfirm}
          disabled={selectedSeatList.length === 0}
        >
          CONFIRM
        </button>
      </div>

      <div className={styles.neoSummaryFooter}>
        <button className={`${styles.neoBtn} ${styles.neoBtnDanger}`} onClick={onResetAll}>
          HARD RESET ALL BOOKINGS
        </button>
      </div>
    </div>
  );
}

export default BookingSummary;
