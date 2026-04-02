'use client'

import { useState } from 'react'

const initialUsers = [
  { id: 1, name: 'Admin User', email: 'admin@foodpass.pe', role: 'Admin', dept: 'Sistemas', status: 'activo', joined: '2025-01-15' },
  { id: 2, name: 'Carlos Martínez', email: 'c.martinez@uni.pe', role: 'Estudiante', dept: 'Ingeniería', status: 'activo', joined: '2025-02-01' },
  { id: 3, name: 'María Rodríguez', email: 'm.rodriguez@uni.pe', role: 'Estudiante', dept: 'Administración', status: 'activo', joined: '2025-02-01' },
  { id: 4, name: 'Luis Torres', email: 'l.torres@uni.pe', role: 'Docente', dept: 'Matemáticas', status: 'activo', joined: '2025-01-20' },
  { id: 5, name: 'Sara Vega', email: 's.vega@uni.pe', role: 'Docente', dept: 'Física', status: 'activo', joined: '2025-01-20' },
  { id: 6, name: 'Pedro Cajero', email: 'p.cajero@foodpass.pe', role: 'Cajero', dept: 'Comedor', status: 'activo', joined: '2025-01-10' },
  { id: 7, name: 'Ana López', email: 'a.lopez@uni.pe', role: 'Estudiante', dept: 'Contabilidad', status: 'inactivo', joined: '2025-03-05' },
]

const roleConfig: Record<string, { bg: string; color: string }> = {
  Admin: { bg: '#FFE4E4', color: '#B91C1C' },
  Cajero: { bg: '#FEF3C7', color: '#92400E' },
  Docente: { bg: '#EDE9FE', color: '#5B21B6' },
  Estudiante: { bg: '#DBEAFE', color: '#1E40AF' },
}

export default function UsuariosPage() {
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('todos')

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchRole = roleFilter === 'todos' || u.role === roleFilter
    return matchSearch && matchRole
  })

  const toggleStatus = (id: number) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'activo' ? 'inactivo' : 'activo' } : u))
  }

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 24, fontWeight: 800 }}>Usuarios</h2>
        <p style={{ color: 'var(--gray-400)', fontSize: 14, marginTop: 4 }}>Gestiona cuentas y roles del sistema</p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {['Admin', 'Cajero', 'Docente', 'Estudiante'].map(role => {
          const count = users.filter(u => u.role === role).length
          const r = roleConfig[role]
          return (
            <div key={role} style={{
              background: 'var(--white)',
              border: '1px solid var(--gray-200)',
              borderRadius: 10,
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 10
            }}>
              <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: r.bg, color: r.color }}>{role}</span>
              <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 18 }}>{count}</span>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} width="15" height="15" fill="none" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nombre o email..."
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 9, border: '1.5px solid var(--gray-200)', fontSize: 13, outline: 'none', fontFamily: 'DM Sans', background: 'var(--white)' }}
          />
        </div>
        <select
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          style={{ padding: '9px 12px', borderRadius: 9, border: '1.5px solid var(--gray-200)', fontSize: 13, fontFamily: 'DM Sans', background: 'var(--white)', color: 'var(--gray-800)' }}
        >
          <option value="todos">Todos los roles</option>
          <option value="Admin">Admin</option>
          <option value="Cajero">Cajero</option>
          <option value="Docente">Docente</option>
          <option value="Estudiante">Estudiante</option>
        </select>
        <button style={{
          marginLeft: 'auto',
          background: 'var(--orange)',
          color: '#fff',
          border: 'none',
          borderRadius: 9,
          padding: '9px 18px',
          fontSize: 13,
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'Plus Jakarta Sans'
        }}>
          + Nuevo Usuario
        </button>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--white)', borderRadius: 14, border: '1px solid var(--gray-200)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)' }}>
              {['Usuario', 'Email', 'Rol', 'Departamento', 'Estado', 'Registro', 'Acciones'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--gray-400)', letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: 'Plus Jakarta Sans' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => {
              const r = roleConfig[user.role]
              return (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--gray-100)', background: i % 2 === 0 ? 'var(--white)' : 'var(--gray-50)' }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--green-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>
                        {user.role === 'Estudiante' ? '🎓' : user.role === 'Docente' ? '👨‍🏫' : user.role === 'Cajero' ? '💼' : '⚙️'}
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{user.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--gray-600)' }}>{user.email}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: r.bg, color: r.color }}>{user.role}</span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--gray-600)' }}>{user.dept}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600,
                      padding: '3px 9px', borderRadius: 99,
                      background: user.status === 'activo' ? '#D8F3DC' : 'var(--gray-100)',
                      color: user.status === 'activo' ? '#1B4332' : 'var(--gray-400)'
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--gray-400)' }}>{user.joined}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: 5 }}>
                      <button style={{ background: 'var(--gray-100)', border: 'none', borderRadius: 7, padding: '5px 10px', fontSize: 11, cursor: 'pointer', color: 'var(--gray-600)' }}>✏️ Editar</button>
                      <button onClick={() => toggleStatus(user.id)} style={{
                        background: user.status === 'activo' ? '#FFE4E4' : 'var(--green-pale)',
                        border: 'none', borderRadius: 7, padding: '5px 10px', fontSize: 11, cursor: 'pointer',
                        color: user.status === 'activo' ? '#B91C1C' : 'var(--green-dark)'
                      }}>
                        {user.status === 'activo' ? 'Desactivar' : 'Activar'}
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}