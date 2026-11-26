import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrophy } from '@fortawesome/free-solid-svg-icons'
import { faDiscord } from '@fortawesome/free-brands-svg-icons'
import guildLogo from '../assets/guild-logo.jpg'
import serverIcon from '../assets/rainbow-paradise.png'
import '../App.css'

const DISCORD_URL = 'https://discord.gg/nSJnaJtGSn'
const ZALO_URL = 'https://zalo.me/g/budq4ofaozltlcedmsti'

function ZaloIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className={className}>
      <path d="M24 4C12.95 4 4 12.95 4 24c0 4.1 1.25 7.9 3.4 11.08L5.2 42.42c-.22.75.46 1.43 1.21 1.21l7.34-2.2C16.9 43.1 20.35 44 24 44c11.05 0 20-8.95 20-20S35.05 4 24 4zm2 27.5h-9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5h6.38l-7.44-9.3c-.34-.43-.44-.99-.26-1.51.18-.52.66-.89 1.22-.89h8.6c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5.98l7.44 9.3c.34.43.44.99.26 1.51-.18.52-.66.89-1.22.89zm9 0c-.83 0-1.5-.67-1.5-1.5v-11c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v11c0 .83-.67 1.5-1.5 1.5z" />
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
              className="flex items-center gap-1.5 hover:text-[#5865F2] transition"
            >
              <FontAwesomeIcon icon={faDiscord} />
              <span>Discord</span>
            </a>
          </li>
          <li>
            <a 
              href={ZALO_URL} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#0068ff] transition"
            >
              <ZaloIcon className="w-3.5 h-3.5" />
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
              className="btn-primary flex items-center gap-2 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #5865F2, #4752C4)', borderColor: '#7983f5' }}
            >
              <FontAwesomeIcon icon={faDiscord} className="btn-icon text-white" />
              Kênh Discord
            </a>
            <a 
              href={ZALO_URL} 
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex items-center gap-2 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #0068ff, #004bbd)', borderColor: '#428eff' }}
            >
              <ZaloIcon className="w-4 h-4 text-white" />
              Nhóm Zalo
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-header">
                <FontAwesomeIcon icon={faTrophy} className="stat-icon" />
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
