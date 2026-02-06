import React, { useState } from "react";
import { login } from "../api";

interface Props {
  onLogin: (token: string, username: string) => void;
}

const LoginForm: React.FC<Props> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await login(username, password);
    if (res.token) {
      onLogin(res.token, username);
      setUsername("");
      setPassword("");
      setError("");
    } else {
      setError("ログイン失敗: ユーザー名またはパスワードが違います");
    }
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-800">ログイン</h2>
      {error && <div className="text-red-600 text-sm bg-red-100 border border-red-200 rounded-lg p-3 text-center">{error}</div>}
      <div className="space-y-4">
        <input
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="ユーザー名"
          required
        />
        <input
          type="password"
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="パスワード"
          required
        />
      </div>
      <button type="submit" className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">ログイン</button>
    </form>
  );
};

export default LoginForm; 