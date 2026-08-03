export type UserRole =
  | "public"
  | "student"
  | "parent"
  | "teacher"
  | "content_editor"
  | "administrator"
  | "super_administrator";

export type ClassFormat = "physical" | "online" | "hybrid";
export type AudienceType = "children" | "adults" | "youth" | "all";
export type ProficiencyLevel =
  | "pre-primary"
  | "beginner"
  | "elementary"
  | "intermediate"
  | "advanced"
  | "conversational";

export type ClassStatus =
  | "Registration Open"
  | "Registration Closing Soon"
  | "Few Seats Remaining"
  | "Waitlist Available"
  | "Registration Closed"
  | "Class Starting Soon"
  | "Class Started"
  | "Completed"
  | "Cancelled"
  | "Postponed";

export type EventStatus =
  | "Upcoming"
  | "Happening Today"
  | "Happening This Week"
  | "Registration Open"
  | "Registration Closing Soon"
  | "Few Seats Remaining"
  | "Registration Closed"
  | "Completed"
  | "Cancelled"
  | "Postponed";

export type EventCategory =
  | "Malayalam competitions"
  | "Cultural celebrations"
  | "Student performances"
  | "Malayalam workshops"
  | "Reading programmes"
  | "Teacher training"
  | "Community gatherings"
  | "Annual day"
  | "Holiday programmes"
  | "Youth activities";

export type NewsCategory =
  | "MLES News"
  | "Class Updates"
  | "Event Announcements"
  | "Student Achievements"
  | "Malayalam Education News"
  | "Community News"
  | "Singapore Updates"
  | "Kerala Cultural News";

export type RegistrationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "waitlisted"
  | "cancelled";

export type ManualOverride = "none" | "cancelled" | "postponed";

export interface Location {
  id: string;
  name: string;
  slug: string;
  address: string;
  nearestMrt: string;
  region: string;
  isOnline: boolean;
  mapUrl: string;
  image: string;
  latitude?: number;
  longitude?: number;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  specialties: string[];
  email: string;
}

export interface Course {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  ageGroup: string;
  ageMin: number;
  ageMax: number;
  audience: AudienceType;
  level: ProficiencyLevel;
  levelLabel: string;
  format: ClassFormat;
  duration: string;
  durationWeeks: number;
  fees: number;
  learningOutcomes: string[];
  outline: string[];
  category: string;
}

export interface ClassItem {
  id: string;
  courseId: string;
  slug: string;
  courseName: string;
  image: string;
  shortDescription: string;
  ageGroup: string;
  audience: AudienceType;
  level: ProficiencyLevel;
  levelLabel: string;
  startDate: string;
  endDate: string;
  classDay: string;
  classTime: string;
  duration: string;
  format: ClassFormat;
  locationId: string;
  locationName: string;
  nearestMrt: string;
  teacherId: string;
  teacherName: string;
  fees: number;
  totalSeats: number;
  availableSeats: number;
  registrationOpenDate: string;
  registrationDeadline: string;
  waitlistEnabled: boolean;
  manualOverride: ManualOverride;
  featured: boolean;
  /** When false, hidden from public Classes pages. Defaults to true for legacy mock data. */
  published?: boolean;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  image: string;
  shortDescription: string;
  description: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  nearestMrt: string;
  locationId?: string;
  targetAudience: string;
  ageGroup: string;
  registrationOpenDate: string;
  registrationDeadline: string;
  totalSeats: number;
  availableSeats: number;
  waitlistEnabled: boolean;
  fees: number;
  manualOverride: ManualOverride;
  featured: boolean;
  /** When false, hidden from public Events pages. Defaults to true for legacy mock data. */
  published?: boolean;
}

export interface Announcement {
  id: string;
  text: string;
  link?: string;
  linkLabel?: string;
  startDate: string;
  endDate: string;
  priority: number;
  displayOrder: number;
  active: boolean;
}

export interface HomepageSlide {
  id: string;
  headline: string;
  description: string;
  image: string;
  buttonLabel: string;
  buttonLink: string;
  displayOrder: number;
  startDate: string;
  endDate: string;
  active: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  category: NewsCategory;
  author: string;
  publishedAt: string;
  featured: boolean;
  isExternal: boolean;
  sourceName?: string;
  sourceUrl?: string;
  originalPublishedAt?: string;
  status: "draft" | "scheduled" | "published";
  views?: number;
}

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  year: number;
  eventTag: string;
  featured: boolean;
  itemCount: number;
}

export interface GalleryItem {
  id: string;
  albumId: string;
  type: "image" | "video";
  url: string;
  caption: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image?: string;
  rating: number;
}

export interface Achievement {
  id: string;
  studentName: string;
  title: string;
  description: string;
  year: number;
  image?: string;
}

export interface LearningResource {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: "alphabet" | "vocabulary" | "conversation" | "story" | "worksheet" | "video" | "quiz" | "flashcard" | "grammar" | "song" | "download";
  ageGroup: string;
  level: ProficiencyLevel;
  image: string;
  url?: string;
  featured: boolean;
}

export interface AlphabetLetter {
  letter: string;
  transliteration: string;
  exampleWord: string;
  englishMeaning: string;
  audioHint: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  order: number;
}

export interface VolunteerRole {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  fee: number;
  period: string;
  benefits: string[];
  eligibility: string;
}
