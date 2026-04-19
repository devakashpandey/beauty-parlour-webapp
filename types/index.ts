// ===== Service Types =====
export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  price: number;
  image: string;
  popular?: boolean;
}

export type ServiceCategory =
  | "Hair"
  | "Skin"
  | "Spa"
  | "Bridal"
  | "Nails"
  | "Makeup";

export interface ServiceCategoryInfo {
  name: ServiceCategory;
  description: string;
  icon: string;
  image: string;
}

// ===== Team Types =====
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  image: string;
  rating: number;
  reviews: number;
}

// ===== Testimonial Types =====
export interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  comment: string;
  image: string;
  date: string;
}

// ===== Booking Types =====
export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  stylist: string;
  date: string;
  time: string;
  notes: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

// ===== Navigation Types =====
export interface NavLink {
  label: string;
  href: string;
}

// ===== Stats Types =====
export interface Stat {
  value: string;
  label: string;
}
