import { useEffect, useState } from 'react';
import { articles } from './articles';

export type ArticleComment = {
  id: string;
  articlePath: string;
  articleTitle: string;
  name: string;
  email: string;
  text: string;
  createdAt: string;
};

type StoredComments = Record<string, ArticleComment[]>;

const STORAGE_KEY = 'blakmoh.articleComments.v1';
const UPDATE_EVENT = 'blakmoh-article-comments-updated';

function readStore(): StoredComments {
  if (typeof window === 'undefined') return {};

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(store: StoredComments) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
}

export function loadArticleComments(articlePath: string) {
  return readStore()[articlePath] ?? [];
}

export function addArticleComment(comment: Omit<ArticleComment, 'id' | 'createdAt'>) {
  const store = readStore();
  const nextComment: ArticleComment = {
    ...comment,
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: new Date().toISOString(),
  };

  store[comment.articlePath] = [nextComment, ...(store[comment.articlePath] ?? [])];
  writeStore(store);
  return nextComment;
}

export function loadRecentComments(limit = 5) {
  return Object.values(readStore())
    .flat()
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, limit);
}

export function loadCommentCounts() {
  const store = readStore();
  return articles.reduce<Record<string, number>>((counts, article) => {
    counts[article.path] = (store[article.path]?.length ?? 0) + article.comments;
    return counts;
  }, {});
}

export function useArticleComments(articlePath: string) {
  const [comments, setComments] = useState(() => loadArticleComments(articlePath));

  useEffect(() => {
    const refresh = () => setComments(loadArticleComments(articlePath));
    window.addEventListener(UPDATE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    refresh();
    return () => {
      window.removeEventListener(UPDATE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [articlePath]);

  return comments;
}

export function useCommentCounts() {
  const [counts, setCounts] = useState(loadCommentCounts);

  useEffect(() => {
    const refresh = () => setCounts(loadCommentCounts());
    window.addEventListener(UPDATE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    refresh();
    return () => {
      window.removeEventListener(UPDATE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return counts;
}

export function useRecentComments(limit = 5) {
  const [comments, setComments] = useState(() => loadRecentComments(limit));

  useEffect(() => {
    const refresh = () => setComments(loadRecentComments(limit));
    window.addEventListener(UPDATE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    refresh();
    return () => {
      window.removeEventListener(UPDATE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [limit]);

  return comments;
}

