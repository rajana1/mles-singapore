export type MediaAlbum = {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  coverUrl: string;
  eventTag: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type MediaPhoto = {
  id: string;
  albumId: string;
  url: string;
  caption: string;
  featured: boolean;
  createdAt: string;
};

export type MediaManifest = {
  albums: MediaAlbum[];
  photos: MediaPhoto[];
  updatedAt: string;
};
