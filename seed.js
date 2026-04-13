import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://orvbsvgupkonqrgweqop.supabase.co';
const supabaseAnonKey = 'sb_publishable_R6wDM7aFdOe2I7LJR9MKGA_TNDY-iFY';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seed() {
  console.log('Seeding data to Supabase...');

  // 1. Seed Buses
  const buses = [
    { bus_number: 'BUS-01', route: 'North Campus -> Downtown', capacity: 40, driver_name: 'John Doe', staff_name: 'Alice Smith' },
    { bus_number: 'BUS-02', route: 'South Campus -> Tech Park', capacity: 40, driver_name: 'Robert Miller', staff_name: 'Sarah Connor' },
    { bus_number: 'BUS-03', route: 'East Campus -> City Center', capacity: 40, driver_name: 'James Bond', staff_name: 'Eve Moneypenny' }
  ];

  for (const bus of buses) {
    const { error } = await supabase.from('buses').insert(bus);
    if (error) console.error('Error inserting bus:', error.message);
  }

  // 2. Seed Notifications
  const notifications = [
    { type: 'general', message: 'Welcome to the new semester! Bus routes have been updated.' },
    { type: 'traffic', message: 'Heavy traffic near Downtown route, expect 10 min delays.' },
    { type: 'early', message: 'BUS-02 is running 5 minutes early today.' }
  ];

  for (const notification of notifications) {
    const { error } = await supabase.from('notifications').insert(notification);
    if (error) console.error('Error inserting notification:', error.message);
  }

  console.log('Seeding complete! If you saw no errors above, the tables are populated.');
}

seed();
