import { useState, useEffect } from 'react';

const MAX_SELECTIONS = 5;

// Moved out of App.jsx to keep it clean
function generateInitialSeats() {
    const seats = [];

    const addRow = (row, letters, seatClass, basePrice) => {
        letters.forEach((letter, index) => {
            let status = 'available';
            const random = Math.random();
            if (random < 0.15) {
                status = 'occupied';
            } else if (random < 0.25) {
                status = 'reserved';
            }

            const isWindow = index === 0 || index === letters.length - 1;
            let finalPrice = isWindow ? Math.round(basePrice * 1.2) : basePrice;

            seats.push({
                id: `${row}${letter}`,
                number: `${row}${letter}`,
                status,
                class: seatClass,
                basePrice,
                price: finalPrice,
                isWindow,
            });
        });
    };

    for (let row = 1; row <= 2; row++) {
        addRow(row, ['A', 'B', 'E', 'F'], 'Business', 300);
    }

    for (let row = 3; row <= 29; row++) {
        addRow(row, ['A', 'B', 'C', 'D', 'E', 'F'], 'Economy', 100);
    }

    return seats;
}

export function useSeats() {
    const [seats, setSeats] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [modal, setModal] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'confirm',
        onConfirm: () => { },
    });

    useEffect(() => {
        const savedSeats = localStorage.getItem('airplaneSeats');
        if (savedSeats) {
            const parsedSeats = JSON.parse(savedSeats);
            if (parsedSeats.length !== 170) {
                localStorage.removeItem('airplaneSeats');
                const initialSeats = generateInitialSeats();
                setSeats(initialSeats);
            } else {
                setSeats(parsedSeats);
            }
        } else {
            const initialSeats = generateInitialSeats();
            setSeats(initialSeats);
        }
    }, []);

    useEffect(() => {
        if (seats.length > 0) {
            localStorage.setItem('airplaneSeats', JSON.stringify(seats));
        }
    }, [seats]);

    const selectedSeats = seats.filter(seat => seat.status === 'selected');
    const selectedCount = selectedSeats.length;

    const handleSelect = (seatId) => {
        setErrorMessage('');
        const seat = seats.find(s => s.id === seatId);
        if (!seat) return;

        if (seat.status === 'selected') {
            handleDeselect(seatId);
            return;
        }

        if (seat.status === 'available') {
            if (selectedCount >= MAX_SELECTIONS) {
                setErrorMessage(`You can select a maximum of ${MAX_SELECTIONS} seats.`);
                return;
            }
            setSeats(prevSeats =>
                prevSeats.map(s => s.id === seatId ? { ...s, status: 'selected' } : s)
            );
            return;
        }

        if (seat.status === 'reserved' || seat.status === 'occupied') {
            setModal({
                isOpen: true,
                title: 'UNBOOK SEAT',
                message: `Remove booking for seat ${seat.number}?`,
                type: 'confirm',
                onConfirm: () => {
                    setSeats(prevSeats =>
                        prevSeats.map(s => s.id === seatId ? { ...s, status: 'available' } : s)
                    );
                    closeModal();
                },
            });
        }
    };

    const handleDeselect = (seatId) => {
        setErrorMessage('');
        setSeats(prevSeats =>
            prevSeats.map(seat =>
                seat.id === seatId ? { ...seat, status: 'available' } : seat
            )
        );
    };

    const handleResetAll = () => {
        setModal({
            isOpen: true,
            title: 'SYSTEM RESET',
            message: 'PURGE ALL ACTIVE BOOKINGS AND RESET TO DEFAULT?',
            type: 'confirm',
            onConfirm: () => {
                setSeats(prevSeats =>
                    prevSeats.map(seat => ({ ...seat, status: 'available' }))
                );
                closeModal();
            },
        });
    };

    const handleCancelSelection = () => {
        setSeats(prevSeats =>
            prevSeats.map(seat =>
                seat.status === 'selected' ? { ...seat, status: 'available' } : seat
            )
        );
        setErrorMessage('');
    };

    const handleConfirmBooking = () => {
        if (selectedCount === 0) {
            setErrorMessage('Please select at least one seat.');
            return;
        }

        setModal({
            isOpen: true,
            title: 'Confirm Booking',
            message: `Are you sure you want to book ${selectedCount} seat(s): ${selectedSeats.map(s => s.number).join(', ')}?`,
            type: 'confirm',
            onConfirm: finalizeBooking,
        });
    };

    const finalizeBooking = () => {
        setSeats(prevSeats =>
            prevSeats.map(seat =>
                seat.status === 'selected' ? { ...seat, status: 'reserved' } : seat
            )
        );
        setModal({
            isOpen: true,
            title: 'Booking Confirmed!',
            message: `Your ${selectedCount} seat(s) have been successfully reserved.`,
            type: 'success',
            onConfirm: closeModal,
        });
    };

    const closeModal = () => {
        setModal(prev => ({ ...prev, isOpen: false }));
    };

    return {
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
    };
}
