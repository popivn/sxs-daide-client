import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUsers,
  faUserPlus,
  faTrophy,
  faDragon,
  faArrowUpRightFromSquare,
  faCheck,
  faXmark,
  faClock,
} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

export default function BoDashboard() {
  const stats = [
    { title: 'Tổng Thành Viên', value: '158', diff: '+12 tuần này', icon: faUsers, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { title: 'Đơn Chờ Duyệt', value: '7', diff: 'Cần xử lý', icon: faUserPlus, color: 'text-red-400', bg: 'bg-red-400/10' },
    { title: 'Quỹ DKP Đã Cấp', value: '12,450', diff: 'Raid tối qua +350', icon: faTrophy, color: 'text-amber-300', bg: 'bg-amber-300/10' },
    { title: 'World Boss Tuần', value: '6 / 6', diff: '100% Hoàn thành', icon: faDragon, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ]

  const applications = [
    { name: 'KaelThas_99', class: 'Pháp Sư Băng', level: 'Lv. 85', time: '10 phút trước', score: 'GS 4,800' },
    { name: 'Arthur_Ironclad', class: 'Chiến Binh Khiên', level: 'Lv. 88', time: '1 giờ trước', score: 'GS 5,200' },
    { name: 'ShadowDagger', class: 'Thích Khách', level: 'Lv. 84', time: '3 giờ trước', score: 'GS 4,650' },
    { name: 'HolyAura', class: 'Mục Sư Thánh Quang', level: 'Lv. 86', time: '5 giờ trước', score: 'GS 4,950' },
  ]

  const recentActivities = [
    { text: 'Phó Bang duyệt gia nhập cho thành viên FireMage', time: '25 phút trước' },
    { text: 'Kết thúc Raid Rồng Lửa Địa Ngục - Chia DKP thành công', time: 'Hôm qua, 22:30' },
    { text: 'Cập nhật lịch thi đấu Công Thành Chiến chủ nhật', time: 'Hôm qua, 18:00' },
  ]

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      {/* Welcome banner */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-r from-red-950/60 via-stone-900 to-[#140e10] border border-amber-500/25 overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold font-['Grenze_Gotisch'] text-[#f5f0eb] tracking-wide">
              BẢNG ĐIỀU KHIỂN <span className="text-amber-400">BACK OFFICE</span>
            </h1>
            <p className="text-sm text-stone-400 mt-1">
              Chào mừng trở lại! Kiểm tra tình trạng tuyển quân, điểm danh DKP và các hoạt động chiến dịch hôm nay.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/bo/login"
              className="px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs text-stone-300 font-medium transition"
            >
              Chuyển tài khoản
            </Link>
            <Link
              to="/"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-xs font-bold text-white shadow transition flex items-center gap-1.5"
            >
              <span>Trang Chủ</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[10px]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-[#140e10]/70 border border-stone-800/80 hover:border-amber-400/40 transition backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-400">{s.title}</span>
              <div className={`w-9 h-9 rounded-lg ${s.bg} ${s.color} flex items-center justify-center`}>
                <FontAwesomeIcon icon={s.icon} />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-stone-100">{s.value}</div>
              <div className="text-xs text-stone-500 mt-1">{s.diff}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main dashboard columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending applications */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#140e10]/70 border border-stone-800/80">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-stone-200">Đơn Tuyển Quân Chờ Duyệt</h2>
              <p className="text-xs text-stone-400 mt-0.5">Danh sách các dũng sĩ vừa nộp đơn vào bang</p>
            </div>
            <span className="px-2.5 py-1 text-xs rounded-full bg-red-500/20 text-red-400 font-semibold border border-red-500/30">
              7 đơn mới
            </span>
          </div>

          <div className="divide-y divide-stone-800">
            {applications.map((app, i) => (
              <div key={i} className="py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-stone-200 truncate">{app.name}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-stone-800 text-amber-400 font-medium">
                      {app.level}
                    </span>
                  </div>
                  <div className="text-xs text-stone-400 mt-0.5 flex items-center gap-2">
                    <span>{app.class}</span>
                    <span>•</span>
                    <span className="text-stone-500">{app.score}</span>
                    <span>•</span>
                    <span className="text-stone-500 flex items-center gap-1">
                      <FontAwesomeIcon icon={faClock} className="text-[10px]" />
                      {app.time}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    title="Chấp thuận"
                    className="w-8 h-8 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 flex items-center justify-center transition cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faCheck} className="text-xs" />
                  </button>
                  <button
                    type="button"
                    title="Từ chối"
                    className="w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 flex items-center justify-center transition cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faXmark} className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent logs */}
        <div className="p-6 rounded-2xl bg-[#140e10]/70 border border-stone-800/80">
          <h2 className="text-base font-bold text-stone-200 mb-1">Nhật Ký Hoạt Động</h2>
          <p className="text-xs text-stone-400 mb-5">Các thay đổi và hoạt động gần nhất</p>

          <div className="flex flex-col gap-4">
            {recentActivities.map((act, i) => (
              <div key={i} className="relative pl-4 border-l-2 border-amber-500/40 text-xs">
                <div className="text-stone-300 leading-relaxed">{act.text}</div>
                <div className="text-[11px] text-stone-500 mt-1">{act.time}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-stone-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">
              Thao Tác Nhanh
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button 
                type="button"
                className="p-2.5 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 font-medium text-center transition cursor-pointer"
              >
                + Cộng Điểm DKP
              </button>
              <button 
                type="button"
                className="p-2.5 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 font-medium text-center transition cursor-pointer"
              >
                Gửi Thông Báo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
