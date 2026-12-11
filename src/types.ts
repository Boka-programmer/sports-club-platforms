export type ClubRole = "owner" | "admin" | "editor";

export interface Club {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  hero_image_url: string | null;
  primary_color: string;
  accent_color: string;
  phone: string | null;
  email: string | null;
  address: string | null;
}

export interface Membership {
  club_id: string;
  role: ClubRole;
  clubs: Club;
}

export interface SportSection {
  id: string;
  club_id: string;
  name: string;
  slug: string;
  description: string | null;
  min_age: number;
  max_age: number | null;
  image_url: string | null;
  is_active: boolean;
}

export interface Coach {
  id: string;
  club_id: string;
  name: string;
  bio: string | null;
  photo_url: string | null;
  experience_years: number;
  is_active: boolean;
}

export interface Location {
  id: string;
  club_id: string;
  name: string;
  address: string;
  phone: string | null;
}

export interface Training {
  id: string;
  club_id: string;
  section_id: string;
  coach_id: string | null;
  location_id: string | null;
  day_of_week: number;
  start_time: string;
  end_time: string;
}
