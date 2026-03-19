import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { Menu, X, Mountain, ChevronDown, User, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const isLanding = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { label: 'Destinations', path: '/destinations' },
    { label: 'Packages', path: '/packages' },
  ]

  const navBg = isLanding && !scrolled
    ? 'bg-transparent'
    : 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'

  const textColor = isLanding && !scrolled ? 'text-white' : 'text-gray-700'
  const logoColor = isLanding && !scrolled ? 'text-white' : 'text-primary-600'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Mountain className={`w-7 h-7 ${logoColor}`} />
            <span className={`font-bold text-xl ${logoColor}`}>SikkimTrails</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${textColor} hover:bg-white/10`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-colors ${textColor} hover:bg-white/10`}
                >
                  <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-primary-700 font-semibold text-xs">{user.name?.charAt(0)}</span>
                  </div>
                  <span>{user.name?.split(' ')[0]}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden py-1"
                    >
                      <Link to="/dashboard" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <LayoutDashboard className="w-4 h-4 text-gray-400" /> My Dashboard
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <ShieldCheck className="w-4 h-4 text-gray-400" /> Admin Panel
                        </Link>
                      )}
                      <hr className="my-1 border-gray-100" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link to="/login" className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${textColor} hover:bg-white/10`}>
                  Sign In
                </Link>
                <Link to="/signup" className="px-4 py-2 rounded-lg font-semibold text-sm bg-primary-600 hover:bg-primary-700 text-white transition-colors shadow-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            className={`md:hidden p-2 rounded-lg ${textColor}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(link => (
                <Link key={link.path} to={link.path} className="block px-3 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-50 text-sm">
                  {link.label}
                </Link>
              ))}
              <hr className="border-gray-100 my-2" />
              {user ? (
                <>
                  <Link to="/dashboard" className="block px-3 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-50 text-sm">
                    Dashboard
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="block px-3 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-50 text-sm">
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 text-red-600 font-medium rounded-lg hover:bg-red-50 text-sm">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block px-3 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-50 text-sm">
                    Sign In
                  </Link>
                  <Link to="/signup" className="block px-3 py-2.5 text-white font-semibold bg-primary-600 rounded-lg text-sm text-center">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
