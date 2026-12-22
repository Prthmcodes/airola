export enum Page {
  LANDING = 'landing',
  LOGIN = 'login',
  DASHBOARD = 'dashboard',
  ADMIN_DASHBOARD = 'admin_dashboard',
  STAFF_MANAGEMENT = 'staff_management',
  QUOTE = 'quote',
  ADD_PROPERTY = 'add_property',
  PRICING = 'pricing',
  REVIEW = 'review',
  GIVEAWAY = 'giveaway',
  THANKS = 'thanks',
  BONUS = 'bonus',
  ABOUT_US = 'about_us',
  CONTACT = 'contact',
  LEGAL = 'legal',
  NOT_FOUND = 'not_found',
  AREA_STRATFORD = 'area_stratford',
  AREA_CANARY_WHARF = 'area_canary_wharf',
  AREA_ROYAL_WHARF = 'area_royal_wharf',
  AREA_SHOREDITCH = 'area_shoreditch',
  AREA_BETHNAL_GREEN = 'area_bethnal_green',
  AREA_MILE_END = 'area_mile_end',
  AREA_BOW = 'area_bow',
  AREA_CANNING_TOWN = 'area_canning_town',
  AREA_MANOR_PARK = 'area_manor_park',
  AREA_ILFORD = 'area_ilford',
  AREA_GOODMAYES = 'area_goodmayes',
  AREA_CENTRAL_LONDON = 'area_central_london',
  PROPERTY_MANAGERS = 'property_managers',
  TESTIMONIALS = 'testimonials',
  BLOG = 'blog',
  BLOG_COST = 'blog_cost',
  BLOG_CHECKLIST = 'blog_checklist',
  BLOG_DURATION = 'blog_duration',
  BLOG_SAME_DAY = 'blog_same_day',
  BLOG_PHOTO_PROOF = 'blog_photo_proof',
  BLOG_CLEANING_FEE = 'blog_cleaning_fee',
  BLOG_TURNOVER_MEANING = 'blog_turnover_meaning'
}

export type UserRole = 'owner' | 'admin';

// A published (approved) review, as anyone can see it. Never includes the reviewer's email.
export interface Testimonial {
  id: string;
  createdAt: string;
  displayName: string;
  area?: string;
  rating: number;
  body: string;
  verified: boolean;
}

// What the public form sends. Status, verified and notes are always set by the database.
export interface TestimonialSubmission {
  displayName: string;
  area?: string;
  rating: number;
  body: string;
  email: string;
  consent: boolean;
}

export type TestimonialStatus = 'pending' | 'approved' | 'rejected';

// Admin-only view of a review, including the private email and moderation fields.
export interface AdminTestimonial extends Testimonial {
  email: string;
  status: TestimonialStatus;
  adminNote?: string;
}

export interface User {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  isLoggedIn: boolean;
  role: UserRole;
}

export interface Property {
  id: string;
  ownerId?: string;
  ownerName?: string;
  ownerPhone?: string;
  ownerEmail?: string;
  name: string;
  address: string;
  beds: number;
  baths: number;
  lastCleanReport?: string;
  calendarSynced?: boolean;
  listingDocUrl?: string;
  verificationStatus: 'unverified' | 'verified' | 'rejected';
  notes?: string;
}

export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';

export interface CleaningTask {
  id: string;
  ref?: string;
  propertyId?: string;
  ownerId?: string;
  propertyName: string;
  propertyAddress: string;
  ownerName?: string;
  ownerPhone?: string;
  ownerEmail?: string;
  beds: number;
  baths: number;
  type: 'starter' | 'standard' | 'premium';
  status: TaskStatus;
  isPriorityHost?: boolean;
  frequency?: 'one-time' | 'recurring';
  addOns?: string[];
  scheduledAt?: string;
  cleanerName?: string;
  cleanerPhone?: string;
  cleanerRole?: string;
  estimatedArrival?: string;
  price: number;
  notes?: string;
  listingDocUrl?: string;
  verificationStatus?: 'unverified' | 'verified' | 'rejected';
  isGuestRequest?: boolean;
  paymentStatus?: 'unpaid' | 'deposit_paid' | 'paid';
  completedAt?: string;
  confirmationSent?: boolean;
  reminderSent?: boolean;
  rebookOfferSent?: boolean;
  reviewRequestSent?: boolean;
  winbackSent?: boolean;
}

export interface Cleaner {
  id: string;
  name: string;
  role: 'lead' | 'junior' | 'team';
  phone: string;
  status: 'active' | 'inactive';
  joinedAt: string;
}

export interface QuoteData {
  propertyId?: string;
  propertyName?: string;
  address?: string;
  ownerName?: string;
  ownerPhone?: string;
  ownerEmail?: string;
  beds: number;
  baths: number;
  cleaningType: 'starter' | 'standard' | 'premium';
  isPriorityHost: boolean;
  laundry: boolean;
  toiletries: string[];
  frequency: 'one-time' | 'recurring';
  basePrice: number;
  totalPrice?: number;
  calendarUrl?: string;
  notes?: string;
  listingDocUrl?: string;
}

export interface Package {
  name: string;
  price: string;
  oldPrice?: string;
  period?: string;
  description?: string;
  features: string[];
  recommended?: boolean;
  buttonText?: string;
  smallText?: string;
  bonus?: string;
  badge?: string;
}

export interface AirolaNotification {
  id: string;
  type: 'quote_request' | 'booking_reminder' | 'cleaning_complete' | 'system' | 'dispatch';
  title: string;
  subject: string;
  body: string;
  timestamp: string;
  read: boolean;
  recipientRole: UserRole;
  recipientId?: string;
}
