const API_URL = "http://localhost:8080";

export interface Article {
  id: number;
  title: string;
  content: string;
  author: string;
}

export const getArticles = async (): Promise<Article[]> => {
  const res = await fetch(`${API_URL}/articles`);
  return res.json();
};

export const createArticle = async (article: Omit<Article, "id">, token: string): Promise<Article> => {
  const res = await fetch(`${API_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(article),
  });
  return res.json();
};

export const updateArticle = async (id: number, article: Omit<Article, "id">, token: string): Promise<Article> => {
  const res = await fetch(`${API_URL}/articles/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(article),
  });
  return res.json();
};

export const deleteArticle = async (id: number, token: string): Promise<{ message: string }> => {
  const res = await fetch(`${API_URL}/articles/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
};

export const register = async (username: string, password: string): Promise<any> => {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const login = async (username: string, password: string): Promise<{ token?: string }> => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}; 