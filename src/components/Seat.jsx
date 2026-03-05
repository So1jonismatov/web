import React from 'react';
import styles from './Seat.module.css';

const Seat = React.memo(({ seat, onSelect, onDeselect, isAtMaxCapacity }) => {
  const isReservedOrOccupied = seat.status === 'reserved' || seat.status === 'occupied';
  const isSelected = seat.status === 'selected';

  const handleSeatClick = () => {
    if (isAtMaxCapacity && !isReservedOrOccupied && !isSelected) return;

    if (isSelected) {
      onDeselect(seat.id);
    } else {
      onSelect(seat.id);
    }
  };

  const getSeatClass = () => {
    const baseClass = styles.seat;
    switch (seat.status) {
      case 'available': return `${baseClass} ${styles.seatAvailable}`;
      case 'selected': return `${baseClass} ${styles.seatSelected}`;
      case 'reserved': return `${baseClass} ${styles.seatReserved}`;
      case 'occupied': return `${baseClass} ${styles.seatOccupied}`;
      default: return baseClass;
    }
  };

  const disabledClass = isAtMaxCapacity && seat.status === 'available' ? styles.seatDisabled : '';
  const windowClass = seat.isWindow ? styles.seatWindow : '';

  return (
    <button
      className={`${getSeatClass()} ${windowClass} ${disabledClass}`.trim()}
      onClick={handleSeatClick}
      disabled={isAtMaxCapacity && seat.status === 'available'}
      aria-label={`Seat ${seat.number}, ${seat.status}, ${seat.class}, $${seat.price}`}
    >
      <div className={`${styles.seatArmrest} ${styles.leftArmrest}`}></div>
      <div className={styles.seatCore}>
        <div className={styles.seatCushion}>
          <span className={styles.seatId}>{seat.number}</span>
          <span className={styles.seatPriceIndicator}>${seat.price}</span>
        </div>
        <div className={styles.seatBackrest}></div>
      </div>
      <div className={`${styles.seatArmrest} ${styles.rightArmrest}`}></div>
    </button>
  );
}, (prevProps, nextProps) => {
  // Only re-render if the seat's status changes, OR if the max capacity boolean toggles
  return (
    prevProps.seat.status === nextProps.seat.status &&
    prevProps.isAtMaxCapacity === nextProps.isAtMaxCapacity
  );
});

export default Seat;
