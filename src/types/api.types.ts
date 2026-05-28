export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedData<T> {
  data: T[];
  meta: PaginationMeta;
}

export type ContentType = 'BOOK' | 'VIDEO' | 'AUDIO' | 'COURSE';
export type ContentStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type Language = 'EN' | 'TR' | 'AR' | 'RU' | 'DE' | 'FR' | 'ES' | 'ZH';
export type Role = 'USER' | 'ADMIN' | 'SUPER_ADMIN';
export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  role: Role;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconUrl: string | null;
  parentId: string | null;
  parent?: Category;
  children?: Category[];
  createdAt: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Book {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverUrl: string | null;
  fileUrl: string | null;
  fileSize: number | null;
  pageCount: number | null;
  author: string | null;
  publisher: string | null;
  isbn: string | null;
  language: Language;
  status: ContentStatus;
  isFeatured: boolean;
  isPremium: boolean;
  publishedAt: string | null;
  category: Category | null;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface Video {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  thumbnailUrl: string | null;
  videoUrl: string | null;
  hlsUrl: string | null;
  duration: number | null;
  resolution: string | null;
  language: Language;
  status: ContentStatus;
  isFeatured: boolean;
  isPremium: boolean;
  viewCount: number;
  publishedAt: string | null;
  category: Category | null;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface Audio {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverUrl: string | null;
  audioUrl: string | null;
  duration: number | null;
  artist: string | null;
  album: string | null;
  language: Language;
  status: ContentStatus;
  isFeatured: boolean;
  isPremium: boolean;
  playCount: number;
  publishedAt: string | null;
  category: Category | null;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverUrl: string | null;
  instructor: string | null;
  language: Language;
  level: CourseLevel;
  status: ContentStatus;
  isFeatured: boolean;
  isPremium: boolean;
  publishedAt: string | null;
  category: Category | null;
  tags: Tag[];
  lessons?: Lesson[];
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
  videoUrl: string | null;
  duration: number | null;
  order: number;
  isFree: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface DashboardStats {
  totalUsers: number;
  totalBooks: number;
  totalVideos: number;
  totalAudios: number;
  totalCourses: number;
  newUsersToday: number;
  activeUsersThisWeek: number;
}
