import { useState } from 'react';
import slotsData from '../data/data.json';

const ParkingApp = () => {
  const [slots, setSlots] = useState(slotsData);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showFABMenu, setShowFABMenu] = useState(false);

  const handleSlotClick = (slot) => {
    if (slot.status === 'available') {
      // Reserve the slot
      const updatedSlots = slots.map((s) =>
        s.id === slot.id
          ? {
              ...s,
              status: 'reserved',
              reservation: {
                user: 'You',
                time: new Date().toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                duration: '2 hours',
              },
            }
          : s
      );
      setSlots(updatedSlots);
      setSelectedSlot({
        ...slot,
        status: 'reserved',
        reservation: {
          user: 'You',
          time: new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          duration: '2 hours',
        },
      });
      setShowReservationModal(true);
    } else if (slot.status === 'reserved') {
      // Show reservation details
      setSelectedSlot(slot);
      setShowReservationModal(true);
    } else if (slot.status === 'occupied') {
      // Show occupied message
      setSelectedSlot(slot);
      setShowReservationModal(true);
    }
  };

  const getSlotColor = (status) => {
    switch (status) {
      case 'occupied':
        return 'bg-red-500';
      case 'reserved':
        return 'bg-yellow-400';
      case 'available':
        return 'bg-green-500';
      default:
        return 'bg-gray-400';
    }
  };

  const getSlotEmoji = (status) => {
    switch (status) {
      case 'occupied':
        return '🟥';
      case 'reserved':
        return '🟨';
      case 'available':
        return '🟩';
      default:
        return '⬜';
    }
  };

  const closeModal = () => {
    setShowReservationModal(false);
    setSelectedSlot(null);
  };

  const handleFindNearest = () => {
    const availableSlot = slots.find((s) => s.status === 'available');
    if (availableSlot) {
      alert(`Nearest available slot: Slot ${availableSlot.id}`);
    } else {
      alert('No available slots found');
    }
    setShowFABMenu(false);
  };

  const handleMyReservations = () => {
    const myReservations = slots.filter(
      (s) => s.status === 'reserved' && s.reservation?.user === 'You'
    );
    if (myReservations.length > 0) {
      const slotIds = myReservations.map((s) => s.id).join(', ');
      alert(`Your reservations: Slots ${slotIds}`);
    } else {
      alert('You have no active reservations');
    }
    setShowFABMenu(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">Smart Parking</h1>
          <p className="text-sm text-gray-600 mt-1">Parking Allocation System</p>
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-md mx-auto px-4 py-3 bg-white shadow-sm mb-4">
        <div className="flex items-center justify-around text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🟩</span>
            <span className="text-gray-700 font-medium">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🟨</span>
            <span className="text-gray-700 font-medium">Reserved</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🟥</span>
            <span className="text-gray-700 font-medium">Occupied</span>
          </div>
        </div>
      </div>

      {/* Parking Grid */}
      <div className="max-w-md mx-auto px-4">
        <div className="grid grid-cols-4 gap-3">
          {slots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => handleSlotClick(slot)}
              className={`
                ${getSlotColor(slot.status)}
                rounded-xl shadow-md hover:shadow-lg
                transition-all duration-200
                aspect-square
                flex flex-col items-center justify-center
                text-white font-semibold
                active:scale-95
                ${slot.status === 'available' ? 'hover:bg-green-600' : ''}
                ${slot.status === 'reserved' ? 'hover:bg-yellow-500' : ''}
                ${slot.status === 'occupied' ? 'cursor-not-allowed opacity-90' : ''}
              `}
            >
              <span className="text-2xl mb-1">{getSlotEmoji(slot.status)}</span>
              <span className="text-xs">Slot {slot.id}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-20">
        {showFABMenu && (
          <div className="mb-3 space-y-2">
            <button
              onClick={handleFindNearest}
              className="bg-white shadow-lg rounded-full px-4 py-3 flex items-center gap-2 text-gray-700 font-medium hover:bg-gray-50 transition-all"
            >
              <span>🔍</span>
              <span>Find Nearest</span>
            </button>
            <button
              onClick={handleMyReservations}
              className="bg-white shadow-lg rounded-full px-4 py-3 flex items-center gap-2 text-gray-700 font-medium hover:bg-gray-50 transition-all"
            >
              <span>📋</span>
              <span>My Reservations</span>
            </button>
          </div>
        )}
        <button
          onClick={() => setShowFABMenu(!showFABMenu)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center text-2xl transition-all hover:scale-110"
        >
          {showFABMenu ? '✕' : '+'}
        </button>
      </div>

      {/* Modal */}
      {showReservationModal && selectedSlot && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedSlot.status === 'occupied' ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🟥</div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Slot {selectedSlot.id}
                </h2>
                <p className="text-gray-600">Currently Occupied</p>
                <p className="text-sm text-gray-500 mt-2">
                  This slot is not available at the moment.
                </p>
              </div>
            ) : selectedSlot.status === 'reserved' ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🟨</div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Slot {selectedSlot.id}
                </h2>
                <p className="text-gray-600 mb-4">Reserved</p>
                {selectedSlot.reservation && (
                  <div className="bg-gray-50 rounded-lg p-4 text-left">
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm text-gray-600">Reserved by:</span>
                        <p className="font-semibold text-gray-800">
                          {selectedSlot.reservation.user}
                        </p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Time:</span>
                        <p className="font-semibold text-gray-800">
                          {selectedSlot.reservation.time}
                        </p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Duration:</span>
                        <p className="font-semibold text-gray-800">
                          {selectedSlot.reservation.duration}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4">🟩</div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Slot {selectedSlot.id}
                </h2>
                <p className="text-gray-600">Available</p>
              </div>
            )}
            <button
              onClick={closeModal}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParkingApp;

