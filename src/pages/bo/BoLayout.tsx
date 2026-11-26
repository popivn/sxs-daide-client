import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faShieldHalved,
  faChartPie,
  faUsers,
  faUserPlus,
  faDragon,
  faGear,
  faRightFromBracket,
  faHouse,
  faBell,
  faCrown,
} from '@fortawesome/free-solid-svg-icons'
import guildLogo from '../../assets/guild-logo.jpg'

export default function BoLayout() {
  const navigate = useNavigate()

  const authData = localStorage.getItem('bo_auth')
  const user = authData ? JSON.parse(authData).user : null

  const handleLogout = () => {
    localStorage.removeItem('bo_auth')
    navigate('/bo/login')
  }

  const navItems = [
    { to: '/bo', label: 'Tổng Quan (Dashboard)', icon: faChartPie, end: true },
    { to: '/bo/members', label: 'Quản Lý Thành Viên', icon: faUsers, end: false },
    { to: '/bo/applications', label: 'Đơn Tuyển Quân', icon: faUserPlus, end: false },
    { to: '/bo/dkp', label: 'Hệ Thống DKP & Boss', icon: faDragon, end: false },
    { to: '/bo/settings', label: 'Cài Đặt Hệ Thống', icon: faGear, end: false },
  ]

  return (
    <div className="min-h-screen bg-[#0a0809] text-[#f5f0eb] flex flex-col md:flex-row">
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-[#120d0f] border-r border-[#ff4500]/25 flex flex-col shrink-0">
        {/* Brand header */}
        <div className="p-5 border-b border-stone-800/80 flex items-center gap-3">
          <img 
            src={guildLogo} 
            alt="Logo" 
            className="w-10 h-10 rounded-full border border-amber-400 object-cover"
          />
          <div>
            <div className="font-['Grenze_Gotisch'] font-extrabold text-amber-400 text-lg tracking-wide">
              ĐẠI ĐẾ BO
            </div>
            <div className="text-[11px] text-stone-400">Back Office System</div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-4 flex flex-col gap-1.5">
          <div className="px-3 pb-1 text-[10px] uppercase font-bold tracking-wider text-stone-500">
            Quản trị viên
          </div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600/30 to-amber-500/20 text-amber-400 border-l-2 border-amber-400 font-semibold'
                    : 'text-stone-300 hover:bg-stone-800/50 hover:text-[#f5f0eb]'
                }`
              }
            >
              <FontAwesomeIcon icon={item.icon} className="w-4 text-center shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t border-stone-800/80 flex flex-col gap-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs text-stone-400 hover:text-amber-400 hover:bg-stone-800/40 transition"
          >
            <FontAwesomeIcon icon={faHouse} className="w-4" />
            <span>Xem Trang Chủ Guild</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition cursor-pointer"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="w-4" />
            <span>Đăng Xuất</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 px-6 bg-[#0e0a0b]/80 backdrop-blur-md border-b border-[#ff4500]/20 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <FontAwesomeIcon icon={faShieldHalved} className="text-amber-400" />
            <span>Back Office</span>
            <span>/</span>
            <span className="text-stone-200 font-medium">Bảng Điều Khiển</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="relative p-2 rounded-full text-stone-400 hover:text-amber-400 hover:bg-stone-800/60 transition"
              title="Thông báo"
            >
              <FontAwesomeIcon icon={faBell} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            </button>

            <div className="flex items-center gap-2.5 pl-3 border-l border-stone-800">
              {user?.cardImage ? (
                <img
                  src={user.cardImage}
                  alt={user?.displayName || 'Card Image'}
                  className="w-9 h-9 rounded-full object-cover border border-amber-400/60 shadow"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center font-bold text-xs text-white shadow">
                  <FontAwesomeIcon icon={faCrown} />
                </div>
              )}
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-stone-200">
                  {user?.displayName || 'Guild Master'}
                </div>
                <div className="text-[10px] text-amber-400 capitalize">
                  {user?.role || 'Administrator'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content body rendered via Outlet */}
        <main className="flex-1 p-6 md:p-8 bg-[#0a0809]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
