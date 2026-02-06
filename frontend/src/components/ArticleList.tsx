import React, { useEffect, useState } from "react";
import { getArticles, deleteArticle } from "../api";
import type { Article } from "../api";

interface Props {
  token: string;
  onEdit: (article: Article) => void;
}

const ArticleList: React.FC<Props> = ({ token, onEdit }) => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    getArticles().then(setArticles);
  }, []);

  const handleDelete = async (id: number) => {
    if (!token) return alert("ログインしてください");
    await deleteArticle(id, token);
    setArticles(articles.filter((a) => a.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">記事一覧</h2>
      <div className="grid gap-6">
        {articles.map((a) => (
          <div key={a.id} className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-xl text-gray-800">{a.title}</h3>
                <p className="text-sm text-gray-500 mt-1">by {a.author}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  className="p-2 rounded-full bg-yellow-400 hover:bg-yellow-500 text-white transition-colors duration-300"
                  title="編集"
                  onClick={() => onEdit(a)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a4 4 0 01-1.414.828l-4 1a1 1 0 01-1.263-1.263l1-4a4 4 0 01.828-1.414z" /></svg>
                </button>
                <button
                  className="p-2 rounded-full bg-red-500 hover:bg-red-600 text-white transition-colors duration-300"
                  title="削除"
                  onClick={() => handleDelete(a.id)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
            <p className="mt-4 text-gray-600 whitespace-pre-wrap break-words">{a.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleList; 