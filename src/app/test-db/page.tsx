'use client'

import { useEffect, useState } from 'react'

export default function TestDB() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/test-db')
      .then(res => res.json())
      .then(data => {
        setUsers(data.users || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Error:', err)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-8 text-white">Loading...</div>

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">Database Test</h1>
        <div className="bg-white/10 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Users ({users.length})</h2>
          {users.length === 0 ? (
            <p className="text-white/60">No users found. Try signing up!</p>
          ) : (
            <div className="space-y-2">
              {users.map((user: any) => (
                <div key={user.id} className="bg-white/5 p-3 rounded">
                  <p className="text-white">{user.name || 'No name'} - {user.email}</p>
                  <p className="text-white/60 text-sm">Plan: {user.plan} | Created: {new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}