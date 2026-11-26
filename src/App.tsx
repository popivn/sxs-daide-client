import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faCrown,
  faFire,
  faScroll,
  faChessRook,
  faDragon,
  faUsers,
  faCheck,
  faWandMagicSparkles,
  faTrophy,
  faHeadset,
  faUserPlus,
  faRightToBracket,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { faDiscord } from '@fortawesome/free-brands-svg-icons'
import guildLogo from './assets/guild-logo.jpg'
import './App.css'

interface Feature {
  icon: IconDefinition
  title: string
  desc: string
}

const features: Feature[] = [
  {
    icon: faWandMagicSparkles,
    title: 'Kiếm & Trượng Hợp Nhất',
    desc: 'Phối hợp nhịp nhàng giữa khiên thép dũng mãnh tuyến đầu và nguồn sát thương ma pháp hủy diệt từ tuyến sau.',
  },
  {
    icon: faChessRook,
    title: 'Công Thành & Guild Wars',
    desc: 'Chiến thuật tổ chức bài bản, phân định rõ đội hình tiền tuyến, hậu cần và cơ động chiếm cứ điểm.',
  },
  {
    icon: faDragon,
    title: 'Săn Boss & Raid Thần Thoại',
    desc: 'Lên lịch săn World Boss mỗi tối, chia sẻ trang bị và tài nguyên minh bạch theo hệ thống đóng góp DKP.',
  },
  {
    icon: faUsers,
    title: 'Cộng Đồng Nhiệt Huyết',
    desc: 'Kênh Discord voice sôi nổi mỗi ngày, sẵn sàng hỗ trợ thành viên mới nâng cấp trang bị và vượt ải.',
  },
]

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="brand">
          <img src={guildLogo} alt="Đại Đế Guild Logo" className="brand-logo" />
          <div className="brand-text">
            <h1>ĐẠI ĐẾ</h1>
            <span>Sword & Staff Online</span>
          </div>
        </a>

        <ul className="nav-links">
          <li><a href="#about">Về Guild</a></li>
          <li><a href="#features">Đặc Điểm</a></li>
          <li><a href="#recruitment">Gia Nhập</a></li>
        </ul>

        <button 
          type="button" 
          className="btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <FontAwesomeIcon icon={faRightToBracket} className="btn-icon" />
          Gia Nhập Guild
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <FontAwesomeIcon icon={faCrown} className="badge-icon" />
            <span>Hùng Bang Đệ Nhất Chiến Quốc</span>
          </div>
          <h1 className="hero-title">
            GUILD <span className="text-gold">ĐẠI ĐẾ</span>
          </h1>
          <p className="hero-subtitle">
            Hội tụ những chiến binh dũng cảm và pháp sư tinh anh bậc nhất lục địa 
            <strong> Sword & Staff Online</strong>. Cùng nhau kiến tạo huyền thoại và chinh phục mọi đỉnh cao!
          </p>

          <div className="hero-actions">
            <button 
              type="button" 
              className="btn-primary" 
              onClick={() => setIsModalOpen(true)}
            >
              <FontAwesomeIcon icon={faFire} className="btn-icon" />
              Đăng Ký Gia Nhập
            </button>
            <a 
              href="#about" 
              className="btn-secondary"
            >
              <FontAwesomeIcon icon={faScroll} className="btn-icon" />
              Tìm Hiểu Thêm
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
            <div className="stat-item">
              <div className="stat-header">
                <FontAwesomeIcon icon={faUsers} className="stat-icon" />
                <h3>150+</h3>
              </div>
              <p>Thành Viên</p>
            </div>
            <div className="stat-item">
              <div className="stat-header">
                <FontAwesomeIcon icon={faHeadset} className="stat-icon" />
                <h3>24/7</h3>
              </div>
              <p>Voice Discord</p>
            </div>
          </div>
        </div>

        <div className="hero-emblem-container">
          <div className="emblem-glow"></div>
          <img 
            src={guildLogo} 
            alt="Huy hiệu Guild Đại Đế" 
            className="hero-emblem" 
          />
        </div>
      </header>

      {/* ABOUT & PHILOSOPHY */}
      <section id="about" className="section">
        <div className="section-header">
          <h2>Tôn Chỉ & Truyền Thống</h2>
          <p>Sức mạnh sinh ra từ kỷ luật, lòng kiên định và tinh thần gắn kết huynh đệ</p>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <div key={index} className="feature-card">
              <div className="card-icon-wrapper">
                <FontAwesomeIcon icon={item.icon} className="card-fa-icon" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RECRUITMENT BANNER */}
      <section id="recruitment" className="section">
        <div className="recruitment-banner">
          <div className="recruit-info">
            <h3>Chiêu Mộ Anh Hùng Lục Địa</h3>
            <p>
              Dù bạn là một Dũng Sĩ xông pha nơi đầu sóng ngọn gió hay một Pháp Sư thao túng càn khôn nguyên tố,
              Đại Đế luôn mở rộng cánh cửa đón chào những đồng đội kiên cường cùng chung lý tưởng.
            </p>
            <ul className="recruit-rules">
              <li>
                <FontAwesomeIcon icon={faCheck} className="rule-check-icon" />
                <span>Tinh thần đồng đội cao</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faCheck} className="rule-check-icon" />
                <span>Online giờ Raid chính (20:00 - 22:00)</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faCheck} className="rule-check-icon" />
                <span>Có mic giao lưu Discord</span>
              </li>
            </ul>
          </div>
          <button 
            type="button" 
            className="btn-primary" 
            style={{ whiteSpace: 'nowrap', padding: '0.9rem 1.8rem' }}
            onClick={() => setIsModalOpen(true)}
          >
            <FontAwesomeIcon icon={faUserPlus} className="btn-icon" />
            Nộp Đơn Tuyển Quân
          </button>
        </div>
      </section>

      {/* MODAL GIA NHẬP */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Gia Nhập Guild Đại Đế</h3>
              <button 
                type="button" 
                className="modal-close" 
                onClick={() => setIsModalOpen(false)}
                aria-label="Đóng"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
            <p>
              Vui lòng tham gia kênh Discord chính thức của Guild hoặc liên hệ với Ban Quản Trị (Guild Master / Phó Bang) trong game để được duyệt vào Guild nhanh nhất!
            </p>
            <div className="modal-actions">
              <a 
                href="https://discord.gg" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-primary" 
                style={{ justifyContent: 'center' }}
              >
                <FontAwesomeIcon icon={faDiscord} className="btn-icon" />
                Tham Gia Kênh Discord
              </a>
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => setIsModalOpen(false)}
                style={{ justifyContent: 'center' }}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-guild-name">GUILD ĐẠI ĐẾ - SWORD & STAFF ONLINE</div>
        <p>© 2026 Đại Đế Guild. Bản quyền thuộc về cộng đồng chiến binh Sword & Staff.</p>
      </footer>
    </>
  )
}

export default App
