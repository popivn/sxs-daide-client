import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faShieldHalved,
  faUser,
  faLock,
  faArrowRight,
  faArrowLeft,
  faCircleExclamation,
} from '@fortawesome/free-solid-svg-icons'
import guildLogo from '../../assets/guild-logo.jpg'

import { API_BASE_URL } from '../../config/api'

export default function BoLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!username.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ tài khoản và mật khẩu!')
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Đăng nhập thất bại!')
      }

      localStorage.setItem(
        'bo_auth',
        JSON.stringify({
          accessToken: data.accessToken,
          user: data.user,
          loggedIn: true,
        }),
      )

      navigate('/bo')
    } catch (err: any) {
      setError(err?.message || 'Không thể kết nối đến máy chủ Back Office.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-[#0a0809]">
      {/* Background radial glows matching the theme */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md relative z-10 backdrop-blur-xl bg-[#140e10]/90 border border-[#ff4500]/30 rounded-2xl p-8 shadow-2xl shadow-red-950/40">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="relative inline-block mb-3">
            <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-md" />
            <img 
              src={guildLogo} 
              alt="Logo Guild Đại Đế" 
              className="relative w-20 h-20 rounded-full object-cover border-2 border-amber-400 mx-auto shadow-lg"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <FontAwesomeIcon icon={faShieldHalved} className="text-xs" />
              <span>Back Office Portal</span>
            </span>
          </div>
          <h1 className="text-3xl font-extrabold font-['Grenze_Gotisch'] text-[#f5f0eb] tracking-wide mt-1 drop-shadow-[0_2px_10px_rgba(255,200,55,0.25)]">
            ĐĂNG NHẬP <span className="text-amber-400">QUẢN TRỊ</span>
          </h1>
          <p className="text-xs text-[#bfa7a7] mt-1.5">
            Hệ thống quản lý nội bộ Guild Đại Đế
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="mb-5 p-3 rounded-lg bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2.5">
            <FontAwesomeIcon icon={faCircleExclamation} className="text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#bfa7a7]">
              Tài Khoản / ID Ban Quản Trị
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 flex items-center pointer-events-none text-stone-500 text-sm">
                <FontAwesomeIcon icon={faUser} />
              </span>
              <input
                type="text"
                placeholder="Nhập tên đăng nhập..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0a0809]/90 border border-stone-800 text-[#f5f0eb] text-sm placeholder-stone-600 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400 transition"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#bfa7a7]">
              Mật Khẩu
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 flex items-center pointer-events-none text-stone-500 text-sm">
                <FontAwesomeIcon icon={faLock} />
              </span>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0a0809]/90 border border-stone-800 text-[#f5f0eb] text-sm placeholder-stone-600 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400 transition"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-stone-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded bg-stone-900 border-stone-700 text-amber-500 focus:ring-0 focus:ring-offset-0 cursor-pointer w-4 h-4"
              />
              <span>Ghi nhớ đăng nhập</span>
            </label>
            <a 
              href="#forgot" 
              onClick={(e) => { e.preventDefault(); alert('Vui lòng liên hệ Guild Master trên Discord để cấp lại mật khẩu!'); }} 
              className="text-amber-400/80 hover:text-amber-300 transition-colors"
            >
              Quên mật khẩu?
            </a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 rounded-lg font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white shadow-lg shadow-red-900/30 transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{isLoading ? 'Đang xác thực...' : 'Đăng Nhập'}</span>
            {!isLoading && <FontAwesomeIcon icon={faArrowRight} />}
          </button>
        </form>

        {/* Footer Back Link */}
        <div className="mt-6 pt-5 border-t border-stone-800/80 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-400 hover:text-amber-400 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Quay về Trang Chủ Guild Đại Đế</span>
          </Link>
        </div>

      </div>
    </div>
  )
}
