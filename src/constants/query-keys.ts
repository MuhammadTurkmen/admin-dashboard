export const QUERY_KEYS = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  users: {
    all: (params?: object) => ['users', params] as const,
    detail: (id: string) => ['users', id] as const,
  },
  books: {
    all: (params?: object) => ['books', params] as const,
    detail: (id: string) => ['books', id] as const,
  },
  videos: {
    all: (params?: object) => ['videos', params] as const,
    detail: (id: string) => ['videos', id] as const,
  },
  audio: {
    all: (params?: object) => ['audio', params] as const,
    detail: (id: string) => ['audio', id] as const,
  },
  courses: {
    all: (params?: object) => ['courses', params] as const,
    detail: (id: string) => ['courses', id] as const,
  },
  categories: {
    all: ['categories'] as const,
    detail: (id: string) => ['categories', id] as const,
  },
  tags: {
    all: ['tags'] as const,
  },
  dashboard: {
    stats: ['dashboard', 'stats'] as const,
  },
} as const;
