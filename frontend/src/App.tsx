import React, { useState } from "react";
import ArticleList from "./components/ArticleList";
import ArticleForm from "./components/ArticleForm";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import type { Article } from "./api";


const App: React.FC = () => {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [editing, setEditing] = useState<Article | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <h1 className="text-4xl font-extrabold text-center text-gray-900">📝 記事投稿アプリ</h1>
        <div className="bg-white shadow-2xl rounded-2xl p-8 space-y-8">
          {!token ? (
            <div className="grid grid-cols-1 gap-8">
              <LoginForm onLogin={(t, u) => { setToken(t); setUsername(u); }} />
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">または</span>
                </div>
              </div>
              <RegisterForm />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-800 font-medium">ログイン中: <b>{username}</b></span>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-500" onClick={() => { setToken(""); setUsername(""); }}>ログアウト</button>
              </div>
              <ArticleForm token={token} article={editing} onSuccess={() => setEditing(null)} username={username} />
            </div>
          )}
        </div>
      </div>
      <div className="max-w-4xl w-full mt-12">
        <ArticleList token={token} onEdit={setEditing} />
      </div>
    </div>
  );
};

export default App;
