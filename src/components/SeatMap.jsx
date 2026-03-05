import React from 'react';
import Seat from './Seat';
import styles from './SeatMap.module.css';

function SeatMap({ seats, onSelect, onDeselect, maxSelections, selectedCount }) {
  const rows = {};
  seats.forEach(seat => {
    const rowNumber = seat.number.slice(0, -1);
    if (!rows[rowNumber]) {
      rows[rowNumber] = [];
    }
    rows[rowNumber].push(seat);
  });

  const sortedRowNumbers = Object.keys(rows).sort((a, b) => parseInt(a) - parseInt(b));

  const handleSeatClick = (seat) => {
    const isReservedOrOccupied = seat.status === 'reserved' || seat.status === 'occupied';
    const isSelected = seat.status === 'selected';
    const isAtMaxCapacity = selectedCount >= maxSelections && !isSelected;

    if (isAtMaxCapacity && !isReservedOrOccupied && !isSelected) return;

    if (isSelected) {
      onDeselect(seat.id);
    } else {
      onSelect(seat.id);
    }
  };

  // Class logic generation moved inside Seat.jsx

  return (
    <div className={styles.blueprintContainer}>
      <div className={styles.schematicHeader}>
        <span className={styles.schematicTitle}>AIRBUS A320 CONFIG // REV C</span>
      </div>

      <div className={styles.fuselage}>
        <div className={`${styles.wing} ${styles.topWing}`}></div>
        <div className={`${styles.wing} ${styles.bottomWing}`}></div>

        <div className={styles.noseCone}>
          <div className={styles.cockpitWindow}></div>
        </div>

        <div className={styles.cabinSection}>
          <div className={`${styles.wallPanel} ${styles.wallLeft}`}>
            {sortedRowNumbers.map(rowNumber => (
              <div key={`win-l-${rowNumber}`} className={styles.windowCutout}></div>
            ))}
          </div>

          <div className={styles.gridArea}>
            <div className={styles.facilityRow}>
              <div className={styles.neoWc}>WC</div>
              <div className={styles.aisleGap}></div>
              <div className={styles.neoWc}>GALLEY</div>
            </div>

            {sortedRowNumbers.map(rowNumber => {
              const rowInt = parseInt(rowNumber);
              const isFirstEconomy = rowInt === 3;

              return (
                <React.Fragment key={rowNumber}>
                  {isFirstEconomy && (
                    <div className={styles.classDivider}>
                      <div className={styles.dividerLine}></div>
                      <span>ECONOMY CLASS</span>
                      <div className={styles.dividerLine}></div>
                    </div>
                  )}
                  <div className={styles.seatRow}>
                    <div className={styles.rowIndicator}>{rowNumber.padStart(2, '0')}</div>
                    <div className={styles.rowCluster}>
                      {rows[rowNumber].map((seat, index) => {
                        const isAtMaxCapacity = selectedCount >= maxSelections && seat.status !== 'selected';
                        const isBusiness = seat.class.includes('Business');
                        const isAisle = isBusiness ? index === 1 : index === 2;

                        return (
                          <div key={seat.id} className={styles.seatModuleWrapper}>
                            <Seat
                              key={seat.id}
                              seat={seat}
                              onSelect={onSelect}
                              onDeselect={onDeselect}
                              isAtMaxCapacity={isAtMaxCapacity}
                            />
                            {isAisle && <div className={styles.aisleGap}></div>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}

            <div className={styles.facilityRow}>
              <div className={styles.neoWc}>WC</div>
              <div className={styles.aisleGap}></div>
              <div className={styles.neoWc}>WC</div>
            </div>
          </div>

          <div className={`${styles.wallPanel} ${styles.wallRight}`}>
            {sortedRowNumbers.map(rowNumber => (
              <div key={`win-r-${rowNumber}`} className={styles.windowCutout}></div>
            ))}
          </div>
        </div>

        <div className={styles.tailCone}>
          <div className={styles.apuExhaust}></div>
        </div>
      </div>
    </div>
  );
}

export default SeatMap;
