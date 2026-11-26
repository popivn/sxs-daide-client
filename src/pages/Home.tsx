import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrophy } from '@fortawesome/free-solid-svg-icons'
import { faDiscord } from '@fortawesome/free-brands-svg-icons'
import guildLogo from '../assets/guild-logo.jpg'
import serverIcon from '../assets/rainbow-paradise.png'
import '../App.css'

const DISCORD_URL = 'https://discord.gg/nSJnaJtGSn'
const ZALO_URL = 'https://zalo.me/g/budq4ofaozltlcedmsti'

function ZaloOfficialIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M24 4C13 4 4 12.3 4 22.5C4 26.6 5.5 30.4 8 33.5L5.5 41.5C5.3 42.1 5.9 42.7 6.5 42.5L14.8 39.5C17.6 40.5 20.7 41 24 41C35 41 44 32.7 44 22.5C44 12.3 35 4 24 4Z"
        fill="#0068FF"
      />
      <path
        d="M23.8 28.5H15.2C14.5 28.5 14 28 14 27.3C14 26.9 14.2 26.5 14.5 26.2L20.8 19.3H15.2C14.5 19.3 14 18.8 14 18.1C14 17.4 14.5 16.9 15.2 16.9H23.5C24.2 16.9 24.7 17.4 24.7 18.1C24.7 18.5 24.5 18.9 24.2 19.2L17.8 26.1H23.8C24.5 26.1 25 26.6 25 27.3C25 28 24.5 28.5 23.8 28.5ZM28 28.5C27.2 28.5 26.6 27.9 26.6 27.1V18.3C26.6 17.5 27.2 16.9 28 16.9C28.8 16.9 29.4 17.5 29.4 18.3V27.1C29.4 27.9 28.8 28.5 28 28.5ZM34.5 28.5C32.3 28.5 30.5 26.7 30.5 24.5V20.9C30.5 18.7 32.3 16.9 34.5 16.9C36.7 16.9 38.5 18.7 38.5 20.9V24.5C38.5 26.7 36.7 28.5 34.5 28.5ZM34.5 19.3C33.6 19.3 32.9 20 32.9 20.9V24.5C32.9 25.4 33.6 26.1 34.5 26.1C35.4 26.1 36.1 25.4 36.1 24.5V20.9C36.1 20 35.4 19.3 34.5 19.3Z"
        fill="white"
      />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="brand">
          <img src={guildLogo} alt="Đại Đế Guild Logo" className="brand-logo" />
          <div className="brand-text">
            <h1>ĐẠI ĐẾ</h1>
            <span>Sword & Staff • Rainbow Paradise</span>
          </div>
        </Link>

        <ul className="nav-links">
          <li>
            <a 
              href={DISCORD_URL} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#c084fc] transition"
            >
              <FontAwesomeIcon icon={faDiscord} className="text-[#818cf8]" />
              <span>Discord</span>
            </a>
          </li>
          <li>
            <a 
              href={ZALO_URL} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#60a5fa] transition"
            >
              <ZaloOfficialIcon className="w-4 h-4" />
              <span>Zalo</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            GUILD <span className="text-gold">ĐẠI ĐẾ</span>
          </h1>
          <p className="hero-subtitle">
            Hội tụ những chiến binh dũng cảm và pháp sư tinh anh bậc nhất lục địa 
            <strong> Sword & Staff Online</strong>. Cùng nhau kiến tạo huyền thoại và chinh phục mọi đỉnh cao!
          </p>

          <div className="hero-actions">
            <a 
              href={DISCORD_URL} 
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex items-center gap-2.5 shadow-lg shadow-purple-900/40"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                borderColor: '#818cf8',
              }}
            >
              <FontAwesomeIcon icon={faDiscord} className="btn-icon text-white text-base" />
              <span>Kênh Discord</span>
            </a>
            <a 
              href={ZALO_URL} 
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex items-center gap-2.5 shadow-lg shadow-blue-900/40"
              style={{
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                borderColor: '#38bdf8',
              }}
            >
              <ZaloOfficialIcon className="w-5 h-5 drop-shadow" />
              <span>Nhóm Zalo</span>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-header">
                <FontAwesomeIcon icon={faTrophy} className="stat-icon text-pink-400" />
                <h3>Top 1</h3>
              </div>
              <p>Guild Rank</p>
            </div>
          </div>
        </div>

        <div className="hero-emblem-container">
          <div className="emblem-glow"></div>
          <img 
            src={serverIcon} 
            alt="Máy chủ Rainbow Paradise" 
            className="hero-emblem" 
          />
        </div>
      </header>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-guild-name">GUILD ĐẠI ĐẾ - SWORD & STAFF ONLINE</div>
        <p>© 2026 Đại Đế Guild. Bản quyền thuộc về PoPi.</p>
      </footer>
    </>
  )
}
