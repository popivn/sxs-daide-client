import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUsers,
  faRotateRight,
  faMagnifyingGlass,
  faShieldHalved,
  faCircleCheck,
  faIdCard,
  faXmark,
  faCrown,
} from '@fortawesome/free-solid-svg-icons'
import { API_BASE_URL } from '../../config/api'

interface UserItem {
  id: string
  username: string
  displayName: string
  roles?: string[]
  role?: string
  cardImage?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export default function BoMembers() {
  const [users, setUsers] = useState<UserItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCardImage, setSelectedCardImage] = useState<{
    displayName: string
    username: string
    cardImage: string
  } | null>(null)

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const authData = localStorage.getItem('bo_auth')
      let token = ''
      if (authData) {
        token = JSON.parse(authData).accessToken || ''
      }

      const res = await fetch(`${API_BASE_URL}/users`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) {
        const errJson = await res.json()
        throw new Error(errJson.message || 'Không thể tải danh sách thành viên.')
      }

      const data = await res.json()
      setUsers(Array.isArray(data) ? data : [])
    } catch (err: any) {
      setError(err?.message || 'Lỗi khi gọi API tải danh sách users.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let ignore = false
    const load = async () => {
      try {
        const authData = localStorage.getItem('bo_auth')
        let token = ''
        if (authData) {
          token = JSON.parse(authData).accessToken || ''
        }

        const res = await fetch(`${API_BASE_URL}/users`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        })

        if (!res.ok) {
          const errJson = await res.json()
          throw new Error(errJson.message || 'Không thể tải danh sách thành viên.')
        }

        const data = await res.json()
        if (!ignore) {
          setUsers(Array.isArray(data) ? data : [])
          setLoading(false)
        }
      } catch (err: any) {
        if (!ignore) {
          setError(err?.message || 'Lỗi khi gọi API tải danh sách users.')
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [])

  const filteredUsers = users.filter((u) => {
    const term = searchTerm.toLowerCase()
    return (
      u.username?.toLowerCase().includes(term) ||
      u.displayName?.toLowerCase().includes(term) ||
      (u.roles && u.roles.some((r) => r.toLowerCase().includes(term)))
    )
  })

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#140e10]/80 border border-[#ff4500]/25 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <FontAwesomeIcon icon={faShieldHalved} />
            <span>Hệ Thống Phân Quyền & Nhân Sự</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-['Grenze_Gotisch'] text-[#f5f0eb] tracking-wide">
            DANH SÁCH <span className="text-amber-400">THÀNH VIÊN GUILD</span>
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            Quản lý thông tin tài khoản, ảnh thẻ (Card Image Base64) và danh sách vai trò của thành viên.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={loading}
          className="self-start sm:self-auto px-4 py-2.5 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-2 border border-stone-700 transition cursor-pointer disabled:opacity-50"
        >
          <FontAwesomeIcon icon={faRotateRight} className={loading ? 'animate-spin' : ''} />
          <span>Làm Mới</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 text-xs pointer-events-none">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </span>
          <input
            type="text"
            placeholder="Tìm theo username, tên hiển thị hoặc vai trò..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#140e10]/80 border border-stone-800 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400 transition"
          />
        </div>

        <div className="text-xs text-stone-400">
          Tổng số: <strong className="text-amber-400">{filteredUsers.length}</strong> thành viên
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchUsers}
            className="underline font-semibold hover:text-red-200 ml-4 cursor-pointer"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* Users Table / List */}
      <div className="overflow-hidden rounded-2xl bg-[#140e10]/70 border border-stone-800/80 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-300">
            <thead className="bg-[#1b1214] text-[11px] font-semibold uppercase tracking-wider text-stone-400 border-b border-stone-800">
              <tr>
                <th className="py-3.5 px-4">Ảnh Thẻ (Card)</th>
                <th className="py-3.5 px-4">Thành Viên</th>
                <th className="py-3.5 px-4">Vai Trò (Roles)</th>
                <th className="py-3.5 px-4">Trạng Thái</th>
                <th className="py-3.5 px-4">Ngày Tạo</th>
                <th className="py-3.5 px-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/70">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-stone-500">
                    <FontAwesomeIcon icon={faRotateRight} className="animate-spin text-lg mb-2 text-amber-400" />
                    <div>Đang tải dữ liệu từ {API_BASE_URL}/users...</div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-stone-500">
                    <FontAwesomeIcon icon={faUsers} className="text-2xl mb-2 text-stone-600" />
                    <div>Không tìm thấy thành viên nào phù hợp.</div>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const userRoles = u.roles || (u.role ? [u.role] : ['member'])
                  return (
                    <tr key={u.id} className="hover:bg-stone-900/40 transition">
                      {/* Avatar / Card Image Thumbnail */}
                      <td className="py-3 px-4">
                        {u.cardImage ? (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedCardImage({
                                displayName: u.displayName,
                                username: u.username,
                                cardImage: u.cardImage!,
                              })
                            }
                            className="relative group cursor-pointer"
                            title="Bấm để xem ảnh thẻ to"
                          >
                            <img
                              src={u.cardImage}
                              alt={u.displayName}
                              className="w-10 h-10 rounded-lg object-cover border border-amber-400/50 group-hover:scale-105 transition shadow"
                            />
                            <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] text-amber-300 font-bold transition">
                              <FontAwesomeIcon icon={faIdCard} />
                            </div>
                          </button>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-400">
                            <FontAwesomeIcon icon={faCrown} />
                          </div>
                        )}
                      </td>

                      {/* Name & Username */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-stone-100">{u.displayName || u.username}</div>
                        <div className="text-[11px] text-stone-500">@{u.username}</div>
                      </td>

                      {/* Roles Badges */}
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1.5">
                          {userRoles.map((r, idx) => {
                            let badgeStyle = 'bg-stone-800 text-stone-300 border-stone-700'
                            if (r === 'admin') {
                              badgeStyle = 'bg-red-500/15 text-red-400 border-red-500/30 font-bold'
                            } else if (r === 'moderator' || r === 'guild_officer') {
                              badgeStyle = 'bg-amber-500/15 text-amber-400 border-amber-500/30 font-semibold'
                            }
                            return (
                              <span
                                key={idx}
                                className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider border ${badgeStyle}`}
                              >
                                {r}
                              </span>
                            )
                          })}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        {u.isActive !== false ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium text-[11px]">
                            <FontAwesomeIcon icon={faCircleCheck} className="text-[10px]" />
                            <span>Hoạt động</span>
                          </span>
                        ) : (
                          <span className="text-red-400 text-[11px]">Đã khóa</span>
                        )}
                      </td>

                      {/* Created At */}
                      <td className="py-3 px-4 text-stone-400 text-[11px]">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString('vi-VN') : '—'}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        {u.cardImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedCardImage({
                                displayName: u.displayName,
                                username: u.username,
                                cardImage: u.cardImage!,
                              })
                            }
                            className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-amber-400 text-[11px] font-medium border border-stone-700 transition cursor-pointer"
                          >
                            Xem Card
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal View Base64 Card Image */}
      {selectedCardImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCardImage(null)}
        >
          <div
            className="relative max-w-sm w-full bg-[#160f11] border border-amber-500/40 rounded-2xl p-6 shadow-2xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCardImage(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white p-1 text-base cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

            <div className="text-xs uppercase font-bold tracking-wider text-amber-400 mb-1">
              Thẻ Thành Viên Bang Hội
            </div>
            <div className="font-['Grenze_Gotisch'] text-xl font-bold text-stone-100 mb-4 text-center">
              {selectedCardImage.displayName} (@{selectedCardImage.username})
            </div>

            <div className="p-2 rounded-xl bg-black/50 border border-stone-800 w-full flex items-center justify-center">
              <img
                src={selectedCardImage.cardImage}
                alt={selectedCardImage.displayName}
                className="max-h-96 w-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
