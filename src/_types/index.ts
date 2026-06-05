export interface User {
  id: string;
  name: string | null;
  email: string | null;
  emailVerified: Date | null;
  image: string | null;
  bio: string | null;
  username: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  author: User;
  tags: Tag[];
  likes: Like[];
  comments: Comment[];
  _count?: { comments: number; likes: number };
}

export interface Comment {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  author: User;
  postId: string;
}

export interface Tag {
  id: string;
  name: string;
  posts?: Post[];
  followers?: FollowTag[];
  _count?: { followers: number; posts: number };
}

export interface Like {
  id: string;
  userId: string;
  postId: string;
  createdAt: Date;
  user: User;
}

export interface FollowTag {
  id: string;
  userId: string;
  tagId: string;
  tag: Tag;
  user: User;
}

export type PostWithRelations = Post & {
  author: User;
  tags: Tag[];
  likes: Like[];
  comments: (Comment & { author: User })[];
  _count: { comments: number; likes: number };
};

export type FeedFilters = {
  tag?: string;
  search?: string;
  sort?: "latest" | "popular" | "oldest";
};
