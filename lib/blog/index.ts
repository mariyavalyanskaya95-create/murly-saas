import { POSTS } from './posts';
import { POSTS_2 } from './posts-2';
import { POSTS_3 } from './posts-3';
import { POSTS_4 } from './posts-4';
export type { Post, Block, Lang2 } from './types';
export const BLOG = [...POSTS, ...POSTS_2, ...POSTS_3, ...POSTS_4].sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => BLOG.find((p) => p.slug === slug);
