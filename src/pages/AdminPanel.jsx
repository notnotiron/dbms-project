import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, MapPin, Package, Users, Star, Trash2,
  Plus, Edit2, ChevronRight, Mountain, CalendarCheck, Search,
  BarChart3, TrendingUp, Activity, ShieldCheck
} from 'lucide-react'
import { destinations, tourPackages, bookings, reviews, users } from '../data/mockData'
import Modal from '../components/common/Modal'

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'destinations', label: 'Destinations', icon: MapPin },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'reviews', label: 'Reviews', icon: Star },
]

function StatCard({ icon: Icon, label, value, change, color }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl bg-${color}-100 flex items-center justify-center`}>
          <Icon className={`w-5 h-5 text-${color}-600`} />
        </div>
        {change && (
          <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  )
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('overview')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [modalType, setModalType] = useState('')
  const [localDestinations, setLocalDestinations] = useState([...destinations])
  const [localPackages, setLocalPackages] = useState([...tourPackages])
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const openAdd = (type) => {
    setModalType(type)
    setEditItem(null)
    setModalOpen(true)
  }
  const openEdit = (type, item) => {
    setModalType(type)
    setEditItem(item)
    setModalOpen(true)
  }

  const handleDeleteDestination = (id) => {
    setLocalDestinations(prev => prev.filter(d => d.destination_id !== id))
    setDeleteConfirm(null)
  }
  const handleDeletePackage = (id) => {
    setLocalPackages(prev => prev.filter(p => p.package_id !== id))
    setDeleteConfirm(null)
  }

  const filteredDestinations = localDestinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.district.toLowerCase().includes(search.toLowerCase())
  )

  const filteredPackages = localPackages.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const allBookings = [...bookings]
  const allUsers = [...users]
  const allReviews = [...reviews]

  return (
    <div className="pt-16 min-h-screen bg-gray-50 flex">
      <div className="w-56 bg-white border-r border-gray-100 fixed left-0 top-16 bottom-0 overflow-y-auto hidden md:flex flex-col py-4 px-3">
        <div className="flex items-center gap-2 px-3 mb-6">
          <ShieldCheck className="w-5 h-5 text-primary-600" />
          <span className="font-semibold text-gray-800 text-sm">Admin Panel</span>
        </div>
        {ADMIN_TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearch('') }}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-all ${
              activeTab === tab.id
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 md:ml-56">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex gap-2 mb-6 md:hidden overflow-x-auto pb-1">
            {ADMIN_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                  activeTab === tab.id ? 'bg-primary-50 text-primary-700 border border-primary-200' : 'text-gray-500 bg-white border border-gray-200'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
                  <p className="text-gray-500 mb-6">SikkimTrails platform summary</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <StatCard icon={MapPin} label="Destinations" value={localDestinations.length} change="+2 this month" color="blue" />
                    <StatCard icon={Package} label="Packages" value={localPackages.length} color="purple" />
                    <StatCard icon={Users} label="Users" value={allUsers.length} change="+3 today" color="teal" />
                    <StatCard icon={CalendarCheck} label="Bookings" value={allBookings.length} change="+5 this week" color="amber" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card p-5">
                      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-primary-500" /> Recent Bookings
                      </h3>
                      <div className="space-y-3">
                        {allBookings.map(b => (
                          <div key={b.booking_id} className="flex items-center justify-between text-sm">
                            <div>
                              <p className="font-medium text-gray-900">{b.package_name}</p>
                              <p className="text-gray-400 text-xs">{b.booking_date}</p>
                            </div>
                            <span className={`badge text-xs ${b.status === 'confirmed' ? 'bg-green-50 text-green-700' : b.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                              {b.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="card p-5">
                      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-500" /> Recent Reviews
                      </h3>
                      <div className="space-y-3">
                        {allReviews.slice(0, 4).map(r => (
                          <div key={r.review_id} className="flex items-start gap-2 text-sm">
                            <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                              <span className="text-primary-700 font-semibold text-xs">{r.user_name?.charAt(0)}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 text-xs">{r.user_name}</p>
                              <p className="text-gray-500 text-xs line-clamp-1">{r.comment}</p>
                            </div>
                            <div className="flex items-center gap-0.5 flex-shrink-0">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              <span className="text-xs">{r.rating}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'destinations' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">Destinations</h1>
                      <p className="text-gray-500 text-sm">{localDestinations.length} total destinations</p>
                    </div>
                    <button onClick={() => openAdd('destination')} className="btn-primary text-sm flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Add Destination
                    </button>
                  </div>
                  <div className="mb-4 relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" placeholder="Search destinations..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
                  </div>
                  <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Destination</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">District</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Best Season</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Rating</th>
                            <th className="text-right px-4 py-3 font-medium text-gray-500">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {filteredDestinations.map(d => (
                            <tr key={d.destination_id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                  <img src={d.image} alt={d.name} className="w-9 h-9 rounded-lg object-cover" />
                                  <span className="font-medium text-gray-900">{d.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-gray-500">{d.district}</td>
                              <td className="px-4 py-3 text-gray-500">{d.best_season}</td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1">
                                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                  <span className="text-gray-700 font-medium">{d.rating}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center justify-end gap-2">
                                  <button onClick={() => openEdit('destination', d)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button onClick={() => setDeleteConfirm({ type: 'destination', id: d.destination_id, name: d.name })} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'packages' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">Tour Packages</h1>
                      <p className="text-gray-500 text-sm">{localPackages.length} total packages</p>
                    </div>
                    <button onClick={() => openAdd('package')} className="btn-primary text-sm flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Add Package
                    </button>
                  </div>
                  <div className="mb-4 relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" placeholder="Search packages..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
                  </div>
                  <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Package</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Duration</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Price</th>
                            <th className="text-right px-4 py-3 font-medium text-gray-500">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {filteredPackages.map(p => (
                            <tr key={p.package_id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3">
                                <p className="font-medium text-gray-900">{p.name}</p>
                                <p className="text-xs text-gray-400">{destinations.find(d => d.destination_id === p.destination_id)?.name}</p>
                              </td>
                              <td className="px-4 py-3 text-gray-500">{p.duration_days} Days</td>
                              <td className="px-4 py-3 font-medium text-primary-600">₹{p.price.toLocaleString()}</td>
                              <td className="px-4 py-3">
                                <div className="flex items-center justify-end gap-2">
                                  <button onClick={() => openEdit('package', p)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button onClick={() => setDeleteConfirm({ type: 'package', id: p.package_id, name: p.name })} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'bookings' && (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">Bookings</h1>
                  <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="text-left px-4 py-3 font-medium text-gray-500">#</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Package</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Date</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">People</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Total</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {allBookings.map(b => (
                            <tr key={b.booking_id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3 text-gray-400">#{b.booking_id}</td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-gray-900">{b.package_name}</p>
                                <p className="text-xs text-gray-400">{b.destination}</p>
                              </td>
                              <td className="px-4 py-3 text-gray-500">{b.booking_date}</td>
                              <td className="px-4 py-3 text-gray-700">{b.number_of_people}</td>
                              <td className="px-4 py-3 font-medium text-gray-900">₹{b.total_price?.toLocaleString()}</td>
                              <td className="px-4 py-3">
                                <span className={`badge text-xs ${b.status === 'confirmed' ? 'bg-green-50 text-green-700' : b.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                                  {b.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'users' && (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">Users</h1>
                  <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="text-left px-4 py-3 font-medium text-gray-500">User</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Email</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Role</th>
                            <th className="text-left px-4 py-3 font-medium text-gray-500">Bookings</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {allUsers.map(u => (
                            <tr key={u.user_id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                                    <span className="text-primary-700 font-semibold text-xs">{u.name?.charAt(0)}</span>
                                  </div>
                                  <span className="font-medium text-gray-900">{u.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-gray-500">{u.email}</td>
                              <td className="px-4 py-3">
                                <span className={`badge text-xs ${u.role === 'admin' ? 'bg-purple-50 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                                  {u.role}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-gray-500">{bookings.filter(b => b.user_id === u.user_id).length}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">Reviews</h1>
                  <div className="space-y-4">
                    {allReviews.map((r, i) => {
                      const dest = destinations.find(d => d.destination_id === r.destination_id)
                      return (
                        <div key={r.review_id} className="card p-4 flex items-start gap-4">
                          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-700 font-semibold text-sm">{r.user_name?.charAt(0)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-medium text-gray-900 text-sm">{r.user_name}</p>
                              <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, idx) => (
                                  <Star key={idx} className={`w-3 h-3 ${idx < r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-xs text-primary-600 mb-1">{dest?.name}</p>
                            <p className="text-gray-600 text-sm">{r.comment}</p>
                            <p className="text-xs text-gray-400 mt-1">{r.review_date}</p>
                          </div>
                          <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`${editItem ? 'Edit' : 'Add'} ${modalType === 'destination' ? 'Destination' : 'Package'}`}
      >
        {modalType === 'destination' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
              <input type="text" defaultValue={editItem?.name} className="input-field" placeholder="Destination name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">District</label>
              <select defaultValue={editItem?.district} className="input-field">
                <option>East Sikkim</option>
                <option>West Sikkim</option>
                <option>North Sikkim</option>
                <option>South Sikkim</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea rows={3} defaultValue={editItem?.description} className="input-field resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Best Season</label>
              <input type="text" defaultValue={editItem?.best_season} className="input-field" placeholder="e.g. September – November" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => setModalOpen(false)} className="btn-primary flex-1">{editItem ? 'Update' : 'Create'}</button>
            </div>
          </div>
        )}
        {modalType === 'package' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Package Name</label>
              <input type="text" defaultValue={editItem?.name} className="input-field" placeholder="Package name" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration (Days)</label>
                <input type="number" defaultValue={editItem?.duration_days} className="input-field" min={1} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹)</label>
                <input type="number" defaultValue={editItem?.price} className="input-field" min={0} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea rows={3} defaultValue={editItem?.description} className="input-field resize-none" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => setModalOpen(false)} className="btn-primary flex-1">{editItem ? 'Update' : 'Create'}</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Delete"
        size="sm"
      >
        <p className="text-gray-600 mb-5">
          Are you sure you want to delete <strong>"{deleteConfirm?.name}"</strong>? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
          <button
            onClick={() => {
              if (deleteConfirm.type === 'destination') handleDeleteDestination(deleteConfirm.id)
              else handleDeletePackage(deleteConfirm.id)
            }}
            className="btn-danger flex-1"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  )
}
