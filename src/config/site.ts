export const siteConfig = {
  name: "MLES Singapore",
  fullName: "Malayalam Language Education Society Singapore",
  shortName: "MLES Singapore",
  tagline: "Learn Malayalam. Stay Connected to Your Roots.",
  taglineMl: "മലയാളം പഠിക്കാം, പൈതൃകം നിലനിർത്താം",
  description:
    "Malayalam Language Education Society Singapore promotes Malayalam language learning, cultural programmes, events and community connection for families in Singapore.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mles.sg",
  logo: "/brand/mles-logo.png",
  email: "info@mles.sg",
  phone: "+65 6123 4567",
  address: "Correspondence Address: Singapore",
  timezone: "Asia/Singapore",
  social: {
    facebook: "https://facebook.com/mles.singapore",
    instagram: "https://instagram.com/mles.singapore",
    youtube: "https://youtube.com/@mles.singapore",
    whatsapp: "https://wa.me/6561234567",
  },
  demoAccounts: {
    admin: { email: "admin@mles.sg", password: "demo1234", role: "administrator" },
    parent: { email: "parent@mles.sg", password: "demo1234", role: "parent" },
    teacher: { email: "teacher@mles.sg", password: "demo1234", role: "teacher" },
    student: { email: "student@mles.sg", password: "demo1234", role: "student" },
  },
} as const;

export const navItems = [
  { href: "/", label: "Home", labelKey: "nav.home" },
  { href: "/about", label: "About MLES", labelKey: "nav.about" },
  { href: "/classes", label: "Malayalam Classes", labelKey: "nav.classes" },
  { href: "/locations", label: "Class Locations", labelKey: "nav.locations" },
  { href: "/events", label: "Events", labelKey: "nav.events" },
  { href: "/news", label: "News", labelKey: "nav.news" },
  { href: "/resources", label: "Learning Resources", labelKey: "nav.resources" },
  { href: "/gallery", label: "Gallery", labelKey: "nav.gallery" },
  { href: "/membership", label: "Membership", labelKey: "nav.membership" },
  { href: "/volunteer", label: "Volunteer", labelKey: "nav.volunteer" },
  { href: "/contact", label: "Contact", labelKey: "nav.contact" },
] as const;
