export const mockStudents = [
  { id: "S001", name: "Aadhya Nair", age: 8, course: "Primary Malayalam Level 1", location: "Tampines", status: "Active", parent: "Priya Nair" },
  { id: "S002", name: "Arjun Menon", age: 11, course: "Primary Malayalam Level 2", location: "Serangoon", status: "Active", parent: "Suresh Menon" },
  { id: "S003", name: "Meera Pillai", age: 5, course: "Pre Primary Malayalam", location: "Woodlands", status: "Active", parent: "Lakshmi Pillai" },
  { id: "S004", name: "Rohan Das", age: 14, course: "Malayalam for Teenagers", location: "Central Singapore", status: "Active", parent: "Anita Das" },
  { id: "S005", name: "Isha Kumar", age: 9, course: "Malayalam Conversation", location: "Yishun", status: "Waitlisted", parent: "Vinod Kumar" },
  { id: "S006", name: "Dev Krishnan", age: 12, course: "Reading and Writing", location: "Punggol", status: "Active", parent: "Anitha Krishnan" },
  { id: "S007", name: "Sara Thomas", age: 7, course: "Primary Malayalam Level 1", location: "Jurong East", status: "Active", parent: "Thomas Family" },
  { id: "S008", name: "Kiran Raj", age: 15, course: "Exam Preparation", location: "Tampines", status: "Active", parent: "Raj Family" },
];

export const mockRegistrations = [
  { id: "R101", student: "Nikhil S.", course: "Primary L1", date: "2 Aug 2026", status: "Pending", location: "Woodlands" },
  { id: "R102", student: "Ananya P.", course: "Pre Primary", date: "1 Aug 2026", status: "Approved", location: "Yishun" },
  { id: "R103", student: "Vikram M.", course: "Online Beginners", date: "31 Jul 2026", status: "Pending", location: "Online" },
  { id: "R104", student: "Diya K.", course: "Holiday Programme", date: "30 Jul 2026", status: "Waitlisted", location: "Central" },
  { id: "R105", student: "Arun S.", course: "Adults Conversational", date: "29 Jul 2026", status: "Approved", location: "Jurong" },
];

export const mockEnquiries = [
  { id: "E201", name: "Rekha V.", subject: "Class schedule enquiry", date: "3 Aug 2026", status: "Open", channel: "Contact form" },
  { id: "E202", name: "Manoj T.", subject: "Volunteer interest", date: "2 Aug 2026", status: "In Progress", channel: "Email" },
  { id: "E203", name: "Sneha R.", subject: "Fee payment question", date: "1 Aug 2026", status: "Resolved", channel: "WhatsApp" },
  { id: "E204", name: "George P.", subject: "Corporate workshop", date: "30 Jul 2026", status: "Open", channel: "Contact form" },
];

export const mockVolunteers = [
  { id: "V01", name: "Deepa N.", role: "Event support", status: "Active", hours: 24 },
  { id: "V02", name: "Ravi K.", role: "Class assistant", status: "Active", hours: 18 },
  { id: "V03", name: "Neha S.", role: "Technology", status: "Pending", hours: 0 },
  { id: "V04", name: "Joseph M.", role: "Cultural programme", status: "Active", hours: 32 },
];

export const chartEnrolmentByCourse = [
  { course: "Pre Primary", students: 12 },
  { course: "Primary L1", students: 18 },
  { course: "Primary L2", students: 14 },
  { course: "Reading", students: 8 },
  { course: "Conversation", students: 10 },
  { course: "Teens", students: 6 },
  { course: "Adults", students: 9 },
  { course: "Online", students: 11 },
  { course: "Holiday", students: 5 },
  { course: "Exam Prep", students: 7 },
];

export const chartStudentsByAge = [
  { group: "4–6", count: 12 },
  { group: "7–9", count: 18 },
  { group: "10–12", count: 16 },
  { group: "13–17", count: 8 },
  { group: "18+", count: 6 },
];

export const chartAttendanceTrends = [
  { week: "W1", rate: 92 },
  { week: "W2", rate: 94 },
  { week: "W3", rate: 89 },
  { week: "W4", rate: 95 },
  { week: "W5", rate: 93 },
  { week: "W6", rate: 96 },
  { week: "W7", rate: 91 },
  { week: "W8", rate: 94 },
];

export const chartCapacityUtilisation = [
  { location: "Woodlands", used: 78, total: 100 },
  { location: "Tampines", used: 85, total: 100 },
  { location: "Serangoon", used: 92, total: 100 },
  { location: "Yishun", used: 71, total: 100 },
  { location: "Punggol", used: 65, total: 100 },
  { location: "Jurong", used: 88, total: 100 },
  { location: "Central", used: 74, total: 100 },
  { location: "Online", used: 56, total: 100 },
];

export const chartRegistrationTrends = [
  { month: "Mar", count: 8 },
  { month: "Apr", count: 12 },
  { month: "May", count: 15 },
  { month: "Jun", count: 22 },
  { month: "Jul", count: 18 },
  { month: "Aug", count: 14 },
];

export const chartFeePayment = [
  { name: "Paid", value: 48, color: "#0b5cad" },
  { name: "Partial", value: 7, color: "#3b9ae1" },
  { name: "Pending", value: 5, color: "#b42318" },
];

export const chartStudentsByLocation = [
  { location: "North", students: 22 },
  { location: "East", students: 14 },
  { location: "West", students: 10 },
  { location: "Central", students: 8 },
  { location: "Online", students: 6 },
];

export const chartEventRegistrations = [
  { event: "Onam", registrations: 85 },
  { event: "Reading Fest", registrations: 62 },
  { event: "Parents Workshop", registrations: 45 },
  { event: "Cultural Day", registrations: 78 },
  { event: "Competition", registrations: 34 },
];

export const chartNewsEngagement = [
  { article: "Term 3 Updates", views: 420 },
  { article: "Onam Prep", views: 380 },
  { article: "New Classes", views: 290 },
  { article: "Volunteer Call", views: 210 },
  { article: "Exam Tips", views: 175 },
];

export const parentChildren = [
  {
    id: "c1",
    name: "Aadhya Nair",
    age: 8,
    course: "Primary Malayalam Level 1",
    classDay: "Sunday",
    classTime: "10:00 AM – 12:00 PM",
    location: "Tampines Cultural Centre",
    teacher: "Anitha Krishnan",
    attendance: 92,
  },
  {
    id: "c2",
    name: "Rohan Nair",
    age: 5,
    course: "Pre Primary Malayalam",
    classDay: "Saturday",
    classTime: "9:30 AM – 11:00 AM",
    location: "Woodlands Community Hub",
    teacher: "Meera Pillai",
    attendance: 88,
  },
];

export const parentAnnouncements = [
  { id: "a1", title: "Term 3 class schedule published", date: "1 Aug 2026", priority: "High" },
  { id: "a2", title: "Onam celebration registration open", date: "28 Jul 2026", priority: "Normal" },
  { id: "a3", title: "Holiday programme slots filling fast", date: "25 Jul 2026", priority: "Normal" },
];

export const parentMaterials = [
  { id: "m1", title: "Week 5 — Aksharam practice sheet", type: "PDF", date: "30 Jul 2026" },
  { id: "m2", title: "Malayalam story audio — Kunjikoonan", type: "Audio", date: "27 Jul 2026" },
  { id: "m3", title: "Vocabulary flashcards — Family", type: "PDF", date: "24 Jul 2026" },
];

export const parentHomework = [
  { id: "h1", title: "Write 10 family words in Malayalam", due: "10 Aug 2026", status: "Submitted", child: "Aadhya" },
  { id: "h2", title: "Practice aksharam rows 1–3", due: "12 Aug 2026", status: "Pending", child: "Aadhya" },
  { id: "h3", title: "Sing Malayalam nursery rhyme", due: "8 Aug 2026", status: "Submitted", child: "Rohan" },
];

export const parentResults = [
  { id: "r1", term: "Term 2 2026", subject: "Reading", grade: "A", child: "Aadhya" },
  { id: "r2", term: "Term 2 2026", subject: "Writing", grade: "B+", child: "Aadhya" },
  { id: "r3", term: "Term 2 2026", subject: "Speaking", grade: "A-", child: "Rohan" },
];

export const parentPayments = [
  { id: "p1", date: "15 Jul 2026", description: "Term 3 fees — Aadhya", amount: 220, status: "Paid" },
  { id: "p2", date: "15 Jul 2026", description: "Term 3 fees — Rohan", amount: 180, status: "Paid" },
  { id: "p3", date: "1 Jun 2026", description: "Onam event registration", amount: 25, status: "Paid" },
];

export const studentClasses = [
  { id: "sc1", course: "Primary Malayalam Level 1", day: "Sunday", time: "10:00 AM – 12:00 PM", location: "Tampines", teacher: "Anitha Krishnan", nextClass: "10 Aug 2026" },
];

export const studentMaterials = [
  { id: "sm1", title: "Aksharam workbook — Unit 3", type: "PDF", uploaded: "30 Jul 2026" },
  { id: "sm2", title: "Reading passage — Kunjikoonan", type: "PDF", uploaded: "28 Jul 2026" },
  { id: "sm3", title: "Pronunciation guide audio", type: "Audio", uploaded: "25 Jul 2026" },
];

export const studentHomework = [
  { id: "sh1", title: "Write 10 family words", due: "10 Aug 2026", status: "Submitted", feedback: "Excellent effort!" },
  { id: "sh2", title: "Complete reading worksheet", due: "12 Aug 2026", status: "Pending", feedback: "" },
];

export const studentQuizzes = [
  { id: "q1", title: "Aksharam Quiz — Set 1", questions: 10, score: 9, date: "25 Jul 2026" },
  { id: "q2", title: "Vocabulary Quiz — Family", questions: 8, score: null, date: "Due 11 Aug 2026" },
];

export const teacherClasses = [
  { id: "tc1", course: "Primary Malayalam Level 1", day: "Sunday", time: "10:00 AM – 12:00 PM", location: "Tampines", students: 16, nextClass: "10 Aug 2026" },
  { id: "tc2", course: "Primary Malayalam Level 2", day: "Saturday", time: "2:00 PM – 4:00 PM", location: "Serangoon", students: 13, nextClass: "9 Aug 2026" },
];

export const teacherStudents = [
  { id: "ts1", name: "Aadhya Nair", class: "Primary L1", attendance: "Present", lastMark: "A" },
  { id: "ts2", name: "Arjun Menon", class: "Primary L2", attendance: "Present", lastMark: "B+" },
  { id: "ts3", name: "Meera Pillai", class: "Primary L1", attendance: "Absent", lastMark: "A-" },
  { id: "ts4", name: "Rohan Das", class: "Primary L2", attendance: "Present", lastMark: "A" },
  { id: "ts5", name: "Isha Kumar", class: "Primary L1", attendance: "Late", lastMark: "B" },
  { id: "ts6", name: "Dev Krishnan", class: "Primary L2", attendance: "Present", lastMark: "A-" },
];

export const teacherSchedule = [
  { day: "Saturday", time: "2:00 PM – 4:00 PM", class: "Primary L2", location: "Serangoon" },
  { day: "Sunday", time: "10:00 AM – 12:00 PM", class: "Primary L1", location: "Tampines" },
  { day: "Sunday", time: "1:00 PM – 2:00 PM", class: "Staff meeting", location: "Online" },
];
