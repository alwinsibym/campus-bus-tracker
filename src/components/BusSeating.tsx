import React from 'react';
import { useBus } from '../context/BusContext';
import { User, Armchair, DoorOpen } from 'lucide-react';
import './BusSeating.css';

const BusSeating = ({ interactive = false }: { interactive?: boolean }) => {
  const { seats, toggleSeat } = useBus();

  // Helper to get seat by ID (1-40) or special types
  const getSeat = (id: number | string) => seats.find(s => s.id === id);

  const renderSeat = (id: number | string) => {
    const seat = getSeat(id);
    if (!seat) return <div className="seat-placeholder" />;
    
    if (seat.type === 'door') return (
        <div className="bus-door">
            <DoorOpen size={20} color="var(--primary)" />
            <span>DOOR</span>
        </div>
    );
    
    if (seat.type === 'driver') return (
        <div className="bus-driver-seat">
            <User size={20} color="white" />
            <span>DRIVER</span>
        </div>
    );

    if (seat.type === 'empty') return <div className="seat-empty" />;

    return (
      <button 
        key={id}
        onClick={() => interactive && toggleSeat(id)}
        disabled={!interactive}
        className={`bus-seat ${seat.isOccupied ? 'occupied' : 'available'}`}
      >
        <Armchair size={16} />
        <span className="seat-num">{id}</span>
      </button>
    );
  };

  return (
    <div className="bus-seating-container glass-panel">
      <div className="bus-chassis">
        {/* Front Row: Door and Driver */}
        <div className="bus-row row-front">
           <div className="seat-col">{renderSeat('Door')}</div>
           <div className="seat-col">{renderSeat('E1')}</div>
           <div className="alley" />
           <div className="seat-col">{renderSeat('E2')}</div>
           <div className="seat-col">{renderSeat('Driver')}</div>
        </div>

        {/* Rows 1-7: Passenger Seats (2+3 Layout) */}
        {Array.from({ length: 7 }).map((_, rIdx) => (
          <div key={rIdx} className="bus-row">
            <div className="left-side">
               <div className="seat-col">{renderSeat(rIdx * 5 + 1)}</div>
               <div className="seat-col">{renderSeat(rIdx * 5 + 2)}</div>
            </div>
            <div className="alley" />
            <div className="right-side">
               <div className="seat-col">{renderSeat(rIdx * 5 + 3)}</div>
               <div className="seat-col">{renderSeat(rIdx * 5 + 4)}</div>
               <div className="seat-col">{renderSeat(rIdx * 5 + 5)}</div>
            </div>
          </div>
        ))}

        {/* Last Row: 5 Seats Edge to Edge */}
        <div className="bus-row row-back">
           <div className="seat-col">{renderSeat(36)}</div>
           <div className="seat-col">{renderSeat(37)}</div>
           <div className="seat-col" style={{ width: '20px' }}>{renderSeat(38)}</div>
           <div className="seat-col">{renderSeat(39)}</div>
           <div className="seat-col">{renderSeat(40)}</div>
        </div>
      </div>

      <div className="seating-legend">
         <div className="legend-item"><span className="dot available"></span> Available</div>
         <div className="legend-item"><span className="dot occupied"></span> Occupied</div>
      </div>
    </div>
  );
};

export default BusSeating;
