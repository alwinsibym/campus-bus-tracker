import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

type Role = 'admin' | 'driver' | 'staff' | 'student' | 'parent';

interface Alert {
  id: string;
  type: 'traffic' | 'late' | 'early' | 'general';
  message: string;
  timestamp: Date | string;
}

interface Seat {
  id: number | string;
  isOccupied: boolean;
  type: 'seat' | 'driver' | 'door' | 'empty';
}

interface Bus {
  id: string;
  number: string;
  route: string;
  capacity: number;
  driver: string;
  staff: string;
}

interface UserProfile {
  id?: string;
  email: string;
  role: Role;
  name: string;
  profileImage: string;
  contact: string;
  alternateNumber: string;
  bloodType: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  address: string;
  parentName?: string;
  parentNumber?: string;
  relativeName?: string;
  relativeNumber?: string;
}

interface Trip {
  id: string;
  busId: string;
  startTime: Date | string | null;
  endTime: Date | string | null;
  status: 'idle' | 'running';
  currentLocation: { lat: number; lng: number };
}

interface BusContextType {
  role: Role | null;
  setRole: (role: Role) => void;
  trip: Trip;
  startTrip: () => void;
  stopTrip: () => void;
  seats: Seat[];
  toggleSeat: (id: number | string) => void;
  alerts: Alert[];
  addAlert: (type: Alert['type'], message: string) => void;
  boardStudent: () => void;
  deboardStudent: () => void;
  availableSeats: number;
  eta: string;
  isOffline: boolean;
  offlineQueueCount: number;
  profile: UserProfile;
  updateProfile: (data: UserProfile) => void;
  buses: Bus[];
  addBus: (bus: Bus) => void;
}

const BusContext = createContext<BusContextType | undefined>(undefined);

const generateInitialSeats = (): Seat[] => {
  const layout: Seat[] = [{ id: 'Door', isOccupied: false, type: 'door' }, { id: 'E1', isOccupied: false, type: 'empty' }, { id: 'E2', isOccupied: false, type: 'empty' }, { id: 'Driver', isOccupied: true, type: 'driver' }];
  for (let i = 1; i <= 40; i++) layout.push({ id: i, isOccupied: false, type: 'seat' });
  return layout;
};

export const BusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role | null>(null);
  const [buses, setBuses] = useState<Bus[]>([]);
  const [seats, setSeats] = useState<Seat[]>(generateInitialSeats());
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [trip, setTrip] = useState<Trip>({
    id: 'TRIP-FIXED',
    busId: 'BUS-FIXED',
    startTime: null,
    endTime: null,
    status: 'idle',
    currentLocation: { lat: 12.9716, lng: 77.5946 }
  });
  const [eta, setEta] = useState<string>('Not Started');
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [offlineQueueCount, setOfflineQueueCount] = useState<number>(() => {
    const queue = localStorage.getItem('busOfflineQueue');
    return queue ? JSON.parse(queue).length : 0;
  });

  const [profile, setProfile] = useState<UserProfile>({
    email: 'user@college.net',
    role: 'student',
    name: 'User Name',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    contact: '9876543210',
    alternateNumber: '9123456789',
    bloodType: 'O+',
    emergencyContactName: 'Emergency Person',
    emergencyContactNumber: '9988776655',
    address: '123 College Street, University Campus'
  });

  // 1. Initial Load from Supabase
  useEffect(() => {
    const fetchData = async () => {
      // Fetch Buses
      const { data: busData } = await supabase.from('buses').select('*');
      if (busData) setBuses(busData.map(b => ({ id: b.id, number: b.bus_number, route: b.route, capacity: b.capacity, driver: b.driver_name, staff: b.staff_name })));

      // Fetch Alerts
      const { data: alertData } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(5);
      if (alertData) setAlerts(alertData.map(a => ({ id: a.id, type: a.type, message: a.message, timestamp: a.created_at })));

      // Fetch Trip
      const { data: tripData } = await supabase.from('trips').select('*').eq('status', 'running').maybeSingle();
      if (tripData) setTrip({ id: tripData.id, busId: tripData.bus_id, startTime: tripData.start_time, endTime: tripData.end_time, status: tripData.status, currentLocation: { lat: tripData.current_lat, lng: tripData.current_lng } });
    };

    fetchData();

    // 2. Realtime Subscriptions
    const tripSubscription = supabase.channel('tracking')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'trips' }, payload => {
        const t = payload.new as any;
        setTrip(prev => ({ ...prev, status: t.status, currentLocation: { lat: t.current_lat, lng: t.current_lng } }));
      })
      .subscribe();

    const alertSubscription = supabase.channel('alerts')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, payload => {
        const a = payload.new as any;
        setAlerts(prev => [{ id: a.id, type: a.type, message: a.message, timestamp: a.created_at }, ...prev].slice(0, 5));
      })
      .subscribe();

    // 3. Offline Capabilities & Sync
    const handleOnline = async () => {
      setIsOffline(false);
      const queue = localStorage.getItem('busOfflineQueue');
      if (queue) {
        const parsedQueue = JSON.parse(queue);
        if (parsedQueue.length > 0) {
          // Perform bulk sync
          try {
            await supabase.from('notifications').insert(parsedQueue.map((q: any) => ({ type: q.type, message: q.message })));
            localStorage.removeItem('busOfflineQueue');
            setOfflineQueueCount(0);
            supabase.from('notifications').insert({ type: 'general', message: `SYSTEM RECOVERED: Synced ${parsedQueue.length} offline cached logs.` }).then();
          } catch(err) {
            console.error('Failed to sync offline queue', err);
          }
        }
      }
    };

    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      supabase.removeChannel(tripSubscription);
      supabase.removeChannel(alertSubscription);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addBus = async (bus: Bus) => {
    const { data } = await supabase.from('buses').insert({ bus_number: bus.number, route: bus.route, capacity: bus.capacity, driver_name: bus.driver, staff_name: bus.staff }).select().single();
    if (data) setBuses(prev => [...prev, { id: data.id, number: data.bus_number, route: data.route, capacity: data.capacity, driver: data.driver_name, staff: data.staff_name }]);
  };

  const startTrip = async () => {
    const busId = buses[0]?.id || '00000000-0000-0000-0000-000000000000';
    const { data } = await supabase.from('trips').insert({ bus_id: busId, status: 'running', start_time: new Date() }).select().single();
    if (data) {
      setTrip({ id: data.id, busId: data.bus_id, startTime: data.start_time, endTime: null, status: 'running', currentLocation: { lat: 12.9716, lng: 77.5946 } });
      setEta('Calculating...');
      addAlert('general', 'Bus journey has commenced!');
    }
  };

  const stopTrip = async () => {
    const studentsRemaining = seats.filter(s => s.type === 'seat' && s.isOccupied).length;
    
    if (studentsRemaining > 0) {
       addAlert('general', `CRITICAL: Trip ended with ${studentsRemaining} student(s) still logged on the bus!`);
    } else {
       addAlert('general', 'Bus journey completed safely. All students deboarded.');
    }

    if (trip.id) {
       await supabase.from('trips').update({ status: 'completed', end_time: new Date() }).eq('id', trip.id);
       setTrip(prev => ({ ...prev, status: 'idle' }));
       setEta('Trip Ended');
    }
  };

  const toggleSeat = (id: number | string) => {
    setSeats(prev => prev.map(s => s.id === id ? { ...s, isOccupied: !s.isOccupied } : s));
  };

  const boardStudent = () => {
    const firstAvailable = seats.find(s => s.type === 'seat' && !s.isOccupied);
    if (firstAvailable) toggleSeat(firstAvailable.id);
  };

  const deboardStudent = () => {
    const lastOccupied = [...seats].reverse().find(s => s.type === 'seat' && s.isOccupied);
    if (lastOccupied) toggleSeat(lastOccupied.id);
  };

  const addAlert = async (type: Alert['type'], message: string) => {
    if (isOffline) {
      // Cache alert to offline queue
      const existingQuery = localStorage.getItem('busOfflineQueue');
      const queue = existingQuery ? JSON.parse(existingQuery) : [];
      queue.push({ type, message, timestamp: new Date() });
      localStorage.setItem('busOfflineQueue', JSON.stringify(queue));
      setOfflineQueueCount(queue.length);
      // Optimistically update local UI
      setAlerts(prev => [{ id: Date.now().toString(), type, message, timestamp: new Date() }, ...prev].slice(0, 5));
    } else {
      await supabase.from('notifications').insert({ type, message });
    }
  };

  const updateProfile = (data: UserProfile) => setProfile(data);

  const availableSeats = seats.filter(s => s.type === 'seat' && !s.isOccupied).length;

  // Realtime Simulation (Internal Clock Update to Supabase)
  useEffect(() => {
    let interval: any;
    if (trip.status === 'running' && role === 'driver') {
      let idx = 0;
      const simulationRoute = [
        { lat: 12.9716, lng: 77.5946 }, { lat: 12.9725, lng: 77.5960 }, { lat: 12.9735, lng: 77.5980 },
        { lat: 12.9750, lng: 77.6000 }, { lat: 12.9770, lng: 77.6020 }, { lat: 12.9790, lng: 77.6040 },
        { lat: 12.9810, lng: 77.6060 }, { lat: 12.9830, lng: 77.6080 }, { lat: 12.9850, lng: 77.6100 }, { lat: 12.9870, lng: 77.6120 }
      ];
      interval = setInterval(async () => {
         const nextLoc = simulationRoute[idx % simulationRoute.length];
         
         // Basic ETA Calculation (Mock based on nodes left)
         const nodesLeft = simulationRoute.length - (idx % simulationRoute.length) - 1;
         if (nodesLeft === 0) setEta('Arriving Now');
         else setEta(`${Math.max(1, nodesLeft * 4)} Mins`);

         await supabase.from('trips').update({ current_lat: nextLoc.lat, current_lng: nextLoc.lng }).eq('id', trip.id);
         idx++;
      }, 5000); // Sync to DB every 5 seconds for simulation
    }
    return () => clearInterval(interval);
  }, [trip.status, role]);

  return (
    <BusContext.Provider value={{ 
      role, setRole, trip, startTrip, stopTrip, 
      seats, toggleSeat, alerts, addAlert, boardStudent, deboardStudent,
      availableSeats, eta, profile, updateProfile, buses, addBus,
      isOffline, offlineQueueCount
    }}>
      {children}
    </BusContext.Provider>
  );
};

export const useBus = () => {
  const context = useContext(BusContext);
  if (!context) throw new Error('useBus must be used within a BusProvider');
  return context;
};
