import { classes, courses, locations, teachers } from "./classes";
import { events } from "./events";
import {
  achievements,
  alphabetLetters,
  announcements,
  committeeMembers,
  galleryAlbums,
  galleryItems,
  homepageSlides,
  learningResources,
  membershipPlan,
  newsArticles,
  testimonials,
  volunteerRoles,
} from "./content";
import { isUpcomingClass } from "@/lib/statuses";
import { isUpcomingEvent } from "@/lib/statuses";
import { daysUntil, nowSg, toSg } from "@/lib/date";

export {
  classes,
  courses,
  locations,
  teachers,
  events,
  achievements,
  alphabetLetters,
  announcements,
  committeeMembers,
  galleryAlbums,
  galleryItems,
  homepageSlides,
  learningResources,
  membershipPlan,
  newsArticles,
  testimonials,
  volunteerRoles,
};

export function getActiveAnnouncements(from = new Date()) {
  const now = nowSg(from);
  return announcements
    .filter(
      (a) => a.active && toSg(a.startDate) <= now && toSg(a.endDate) >= now,
    )
    .sort((a, b) => a.displayOrder - b.displayOrder || a.priority - b.priority);
}

export function getActiveSlides(from = new Date()) {
  const now = nowSg(from);
  return homepageSlides
    .filter((s) => s.active && toSg(s.startDate) <= now && toSg(s.endDate) >= now)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getUpcomingClasses(from = new Date(), limit = 6) {
  return classes
    .filter((c) => isUpcomingClass(c, from))
    .sort((a, b) => daysUntil(a.startDate, from) - daysUntil(b.startDate, from))
    .slice(0, limit);
}

export function getAllUpcomingClasses(from = new Date()) {
  return classes
    .filter((c) => isUpcomingClass(c, from))
    .sort((a, b) => daysUntil(a.startDate, from) - daysUntil(b.startDate, from));
}

export function getUpcomingEvents(from = new Date(), limit = 6) {
  return events
    .filter((e) => isUpcomingEvent(e, from))
    .sort((a, b) => daysUntil(a.startDate, from) - daysUntil(b.startDate, from))
    .slice(0, limit);
}

export function getPastEvents(from = new Date()) {
  return events
    .filter((e) => !isUpcomingEvent(e, from))
    .sort((a, b) => daysUntil(b.endDate, from) - daysUntil(a.endDate, from));
}

export function getPublishedNews(from = new Date()) {
  const now = nowSg(from);
  return newsArticles
    .filter((n) => n.status === "published" && toSg(n.publishedAt) <= now)
    .sort(
      (a, b) =>
        toSg(b.publishedAt).getTime() - toSg(a.publishedAt).getTime(),
    );
}

export function getClassBySlug(slug: string) {
  return classes.find((c) => c.slug === slug);
}

export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function getNewsBySlug(slug: string) {
  return newsArticles.find((n) => n.slug === slug);
}

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function searchSite(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return { classes: [], events: [], news: [], resources: [] };
  return {
    classes: classes.filter(
      (c) =>
        c.courseName.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.locationName.toLowerCase().includes(q),
    ),
    events: events.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.shortDescription.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q),
    ),
    news: newsArticles.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q),
    ),
    resources: learningResources.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q),
    ),
  };
}
