'use client';

import { useState } from 'react';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect to admin dashboard
        window.location.href = '/admin';
      } else {
        setError(data.error || '登录失败');
      }
    } catch {
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-[radial-gradient(ellipse_at_30%_40%,rgba(201,169,110,0.05)_0%,transparent_50%),var(--ink)]">
      <div className="w-[90%] max-w-[380px] p-10 bg-surface border border-gold/15 rounded-xl">
        <p className="font-display text-xl font-black text-gold tracking-widest text-center mb-1">岭南遗韵</p>
        <p className="text-center text-xs text-paper/40 mb-10 tracking-wider">管理后台</p>

        <form onSubmit={handleLogin}>
          <div className="mb-6">
            <label className="block text-xs font-medium text-paper/60 mb-1 tracking-wider" htmlFor="username">用户名</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              className="w-full px-3.5 py-2.5 bg-white/4 border border-white/10 rounded text-rice font-body text-sm focus:outline-none focus:border-gold placeholder:text-paper/25 transition-colors"
            />
          </div>
          <div className="mb-6">
            <label className="block text-xs font-medium text-paper/60 mb-1 tracking-wider" htmlFor="password">密码</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full px-3.5 py-2.5 bg-white/4 border border-white/10 rounded text-rice font-body text-sm focus:outline-none focus:border-gold placeholder:text-paper/25 transition-colors"
            />
          </div>

          {error && (
            <p className="text-xs text-vermilion mb-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gold text-ink font-bold text-sm tracking-wider rounded hover:shadow-[0_4px_20px_rgba(201,169,110,0.3)] transition-shadow disabled:opacity-50"
          >
            {loading ? '登录中...' : '登录'}
          </button>
        </form>
      </div>
    </div>
  );
}
