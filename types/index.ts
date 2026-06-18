// Common types for the application

export interface Student {
  id: string;
  name: string;
  email: string;
  grade: string;
  enrollmentDate: Date;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  qualification: string;
  experience: number;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  instructor: string;
  capacity: number;
  enrolled: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: Date;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Innovation';
  icon: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  category: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar?: string;
}

export interface PageMeta {
  title: string;
  description: string;
  image?: string;
  url?: string;
}

export interface NavigationLink {
  label: string;
  href: string;
  submenu?: NavigationLink[];
}

export interface StatCard {
  icon: React.ComponentType;
  number: string;
  label: string;
  color: string;
}
