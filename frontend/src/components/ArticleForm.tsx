import React, { useState } from "react";
import { createArticle, updateArticle } from "../api";
import type { Article } from "../api";
import { validateArticle } from "../utils/validation";

interface Props {
  token: string;
  article?: Article | null;
  onSuccess: () => void;
  username: string;
}

const ArticleForm: React.FC<Props> = ({ token, article, onSuccess, username }) => {
  const [title, setTitle] = useState(article ? article.title : "");
  const [content, setContent] = useState(article ? article.content : "");
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateArticle(title, content);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);
    if (!token) return alert("ログインしてください");
    if (article) {
      await updateArticle(article.id, { title, content, author: article.author }, token);
    } else {
      await createArticle({ title, content, author: username }, token);
    }
    setTitle("");
    setContent("");
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">{article ? "記事編集" : "新規投稿"}</h2>
      {errors.length > 0 && (
        <ul className="text-red-600 text-sm list-disc list-inside bg-red-100 border border-red-200 rounded-lg p-3">
          {errors.map((err, i) => <li key={i}>{err}</li>)}
        </ul>
      )}
      <div className="space-y-4">
        <input
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="タイトル"
          required
        />
        <textarea
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 min-h-[120px]"
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="本文"
          required
        />
      </div>
      <button type="submit" className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">{article ? "更新" : "投稿"}</button>
    </form>
  );
};

export default ArticleForm; 