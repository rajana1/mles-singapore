/**
 * Central image configuration — replace URLs here when swapping assets.
 * Prefer Singapore landmarks (Marina Bay Sands, Merlion, Gardens by the Bay, etc.)
 * and educational/cultural scenes from safe public sources.
 */
export const images = {
  singapore: {
    marinaBaySands:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1920&q=80",
    marinaBayNight:
      "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1920&q=80",
    merlion:
      "https://images.unsplash.com/photo-1496939376859-8594171a3c6e?auto=format&fit=crop&w=1920&q=80",
    gardensByTheBay:
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=1920&q=80",
    singaporeSkyline:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1920&q=80",
    clarkeQuay:
      "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1920&q=80",
    chinatown:
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&q=80",
    sentosa:
      "https://images.unsplash.com/photo-1574227492706-f65b24c3688a?auto=format&fit=crop&w=1600&q=80",
    heliconiaBridge:
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=1600&q=80",
    esplanade:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&q=80",
  },
  /** Dedicated hero slider images */
  slider: {
    marinaBayDay:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1920&q=80",
    gardensSupertrees:
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=1920&q=80",
    singaporeDusk:
      "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1920&q=80",
    citySkyline:
      "https://images.unsplash.com/photo-1496939376859-8594171a3c6e?auto=format&fit=crop&w=1920&q=80",
    classroomLearning:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80",
  },
  education: {
    childrenLearning:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    classroom:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
    reading:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    writing:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    studentsGroup:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80",
    teacher:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    onlineClass:
      "https://images.unsplash.com/photo-1610484826967-09c5720778c7?auto=format&fit=crop&w=1200&q=80",
    books:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    performance:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    workshop:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    cultural:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80",
    competition:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
    celebration:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    community:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
  },
  placeholders: {
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    news:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    gallery:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  },
} as const;

export type ImageKey = keyof typeof images;
