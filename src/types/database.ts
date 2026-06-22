export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone_number: string | null;
  role: 'customer' | 'admin';
  loyalty_points: number;
  created_at: string;
}

export interface DiningCabin {
  id: string;
  name: string;
  capacity: number;
  is_available: boolean;
  created_at: string;
}

export interface TableBooking {
  id: string;
  user_id: string | null;
  cabin_id: string;
  booking_date: string;
  booking_time: string;
  guest_count: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  special_requests: string | null;
  created_at: string;
}

export interface StayRoom {
  id: string;
  room_number: string;
  room_type: 'Deluxe Suite' | 'Royal Suite' | 'Sultani Presidential';
  price_per_night: number;
  is_available: boolean;
  amenities: string[];
  image_url: string | null;
  created_at: string;
}

export interface RoomBooking {
  id: string;
  user_id: string | null;
  room_id: string;
  check_in: string;
  check_out: string;
  guest_count: number;
  total_price: number;
  status: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';
  created_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: 'Mandi' | 'Starters' | 'Desserts' | 'Beverages' | 'Arabic Platters';
  image_url: string | null;
  is_available: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string | null;
  items: {
    menu_item_id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  total_amount: number;
  status: 'pending' | 'cooking' | 'out_for_delivery' | 'delivered' | 'cancelled';
  delivery_address: string | null;
  phone_number: string | null;
  created_at: string;
}
