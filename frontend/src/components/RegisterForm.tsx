import React, { useState } from "react";
import { register } from "../api";

const RegisterForm: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(username, password);
    setSuccess(true);
    setUsername("");
    setPassword("");
    setTimeout(() => setSuccess(false), 2000);
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-800">ユーザー登録</h2>
      {success && <div className="text-green-600 text-sm bg-green-100 border border-green-200 rounded-lg p-3 text-center">登録完了！</div>}
      <div className="space-y-4">
        <input
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="ユーザー名"
          required
        />
        <input
          type="password"
          className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="パスワード"
          required
        />
      </div>
      <button type="submit" className="w-full text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">登録</button>
    </form>
  );
};

export default RegisterForm; 