'use client'

import { useState, useEffect } from 'react'
import { Users, Database, Eye } from 'lucide-react'

export default function AdminPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users')
      const data = await response.json()
      setUsers(data.users || [])
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="glass rounded-2xl p-8 border border-white/20">
          <div className="flex items-center gap-3 mb-8">
            <Database className="w-8 h-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">User Database</h1>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
              <p className="text-white/60 mt-4">Loading users...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="pb-4 text-white/80 font-semibold">ID</th>
                    <th className="pb-4 text-white/80 font-semibold">Name</th>
                    <th className="pb-4 text-white/80 font-semibold">Email</th>
                    <th className="pb-4 text-white/80 font-semibold">Plan</th>
                    <th className="pb-4 text-white/80 font-semibold">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user: any) => (
                    <tr key={user.id} className="border-b border-white/10">
                      <td className="py-4 text-white/60">{user.id}</td>
                      <td className="py-4 text-white">{user.name}</td>
                      <td className="py-4 text-white">{user.email}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          user.plan === 'PRO' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                        }`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="py-4 text-white/60">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {users.length === 0 && (
                <div className="text-center py-8">
                  <Users className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/60">No users found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}