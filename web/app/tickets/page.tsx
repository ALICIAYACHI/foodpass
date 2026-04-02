'use client'

import { useState } from 'react'

const mockTickets = [
  { id: 'TK-0091', user: 'Carlos Martínez', role: 'Estudiante', product: 'Menú Almuerzo A', status: 'activo', expires: '2025-04-04 23:59', time: '08:32' },
  { id: 'TK-0090', user: 'María Rodríguez', role: 'Docente', product: 'Menú Almuerzo B', status: 'consumido', expires: '2025-04-04 23:59', time: '08:28' },
  { id: 'TK-0089', user: 'Juan García', role: 'Estudiante', product: 'Café con Leche', status: 'expirado', expires: '2025-04-02 23:59', time: '07:50' },
  { id: 'TK-0088', user: 'Ana López', role: 'Estudiante', product: 'Sándwich Jamón', status: 'consumido', expires: '2025-04-04 23:59', time: '07:44' },
  { id: 'TK-0087', user: 'Pedro González', role: 'Docente', product: 'Menú Almuerzo A', status: 'activo', expires: '2025-04-05 23:59', time: '07:30' },
]

const statusConfig = {
  activo: { label: 'ACTIVO', bg: '#D8F3DC', color: '#1B4332', border: '#52B788' },
  consumido: { label: 'CONSUMIDO', bg: '#E5E7EB', color: '#4B5563', border: '#9CA3AF' },
  expirado: { label: 'EXPIRADO', bg: '#FFE4E4', color: '#B91C1C', border: '#F87171' },
}

const roleConfig = {
  Estudiante: { bg: '#DBEAFE', color: '#1E40AF' },
  Docente: { bg: '#EDE9FE', color: '#5B21B6' },
}

export default function TicketsPage() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<typeof mockTickets[0] | null>(null)
  const [validating, setValidating] = useState(false)
  const [result, setResult] = useState<'success' | 'error' | null>(null)

  const filtered = mockTickets.filter(t =>
    t.id.toLowerCase().includes(search.toLowerCase()) ||
    t.user.toLowerCase().includes(search.toLowerCase())
  )

  const handleValidate = (ticket: typeof mockTickets[0]) => {
    setSelected(ticket)
    setResult(null)
  }

  const handleConsume = () => {
    setValidating(true)
    setTimeout(() => {
      setValidating(false)
      setResult('success')
    }, 1200)
  }

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 24, fontWeight: 800 }}>
          Validación de Tickets
        </h2>
        <p style={{ color: 'var(--gray-400)', fontSize: 14, marginTop: 4 }}>
          Busca por nombre, ID o escanea el código QR del usuario
        </p>
      </div>

      {/* Search bar */}
      <div style={{
        background: 'var(--white)',
        borderRadius: 14,
        border: '1px solid var(--gray-200)',
        padding: '16px 20px',
        marginBottom: 20,
        display: 'flex',
        gap: 12,
        alignItems: 'center'
      }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} width="16" height="16" fill="none" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nombre, ID de ticket..."
            style={{
              width: '100%',
              padding: '10px 12px 10px 38px',
              borderRadius: 10,
              border: '1.5px solid var(--gray-200)',
              fontSize: 14,
              outline: 'none',
              fontFamily: 'DM Sans',
              background: 'var(--gray-50)',
              color: 'var(--gray-800)',
            }}
          />
        </div>
        <button style={{
          background: 'var(--green-mid)',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          padding: '10px 18px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontFamily: 'Plus Jakarta Sans'
        }}>
          📷 Escanear QR
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 16 }}>

        {/* Table */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 14,
          border: '1px solid var(--gray-200)',
          overflow: 'hidden'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)' }}>
                {['Código', 'Usuario', 'Rol', 'Producto', 'Estado', 'Hora', 'Acción'].map(h => (
                  <th key={h} style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    fontSize: 11,
                    fontWeight: 700,
                    color: 'var(--gray-400)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    fontFamily: 'Plus Jakarta Sans'
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((ticket, i) => {
                const s = statusConfig[ticket.status as keyof typeof statusConfig]
                const r = roleConfig[ticket.role as keyof typeof roleConfig]
                return (
                  <tr key={ticket.id} style={{
                    borderBottom: '1px solid var(--gray-100)',
                    background: selected?.id === ticket.id ? 'rgba(45,106,79,0.04)' : i % 2 === 0 ? 'var(--white)' : 'var(--gray-50)',
                    cursor: 'pointer',
                  }}
                    onClick={() => handleValidate(ticket)}
                  >
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 700, color: 'var(--green-mid)' }}>
                        {ticket.id}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500 }}>{ticket.user}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99, background: r.bg, color: r.color }}>
                        {ticket.role}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--gray-600)' }}>{ticket.product}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 99, background: s.bg, color: s.color, letterSpacing: '0.04em' }}>
                        {s.label}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--gray-400)' }}>{ticket.time}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleValidate(ticket) }}
                        style={{
                          background: ticket.status === 'activo' ? 'var(--green-pale)' : 'var(--gray-100)',
                          color: ticket.status === 'activo' ? 'var(--green-dark)' : 'var(--gray-400)',
                          border: 'none',
                          borderRadius: 7,
                          padding: '5px 12px',
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: 'pointer',
                          fontFamily: 'Plus Jakarta Sans'
                        }}
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Ticket detail panel */}
        {selected && (
          <div style={{
            background: 'var(--white)',
            borderRadius: 14,
            border: '1px solid var(--gray-200)',
            padding: '24px',
            alignSelf: 'flex-start',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 15 }}>Detalle del Ticket</h3>
              <button onClick={() => { setSelected(null); setResult(null) }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--gray-400)' }}>✕</button>
            </div>

            {/* User info */}
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'var(--green-pale)',
                margin: '0 auto 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28
              }}>👤</div>
              <p style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 16 }}>{selected.user}</p>
              <span style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 10px',
                borderRadius: 99,
                background: roleConfig[selected.role as keyof typeof roleConfig]?.bg || '#eee',
                color: roleConfig[selected.role as keyof typeof roleConfig]?.color || '#333',
                marginTop: 4,
                display: 'inline-block'
              }}>
                {selected.role}
              </span>
            </div>

            {/* Ticket code */}
            <div style={{
              background: 'var(--gray-50)',
              borderRadius: 10,
              padding: '14px',
              textAlign: 'center',
              marginBottom: 16,
              border: '1.5px dashed var(--gray-200)'
            }}>
              <p style={{ fontSize: 11, color: 'var(--gray-400)', marginBottom: 4 }}>Código de Ticket</p>
              <p style={{ fontFamily: 'monospace', fontSize: 22, fontWeight: 800, color: 'var(--green-dark)', letterSpacing: 2 }}>
                {selected.id}
              </p>
            </div>

            {/* Status */}
            <div style={{ marginBottom: 16 }}>
              {(() => {
                const s = statusConfig[selected.status as keyof typeof statusConfig]
                return (
                  <div style={{
                    background: s.bg,
                    color: s.color,
                    borderRadius: 10,
                    padding: '12px',
                    textAlign: 'center',
                    fontFamily: 'Plus Jakarta Sans',
                    fontWeight: 800,
                    fontSize: 15,
                    border: `1.5px solid ${s.border}`,
                    letterSpacing: '0.06em'
                  }}>
                    {s.label}
                  </div>
                )
              })()}
            </div>

            {/* Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {[
                { label: 'Producto', value: selected.product },
                { label: 'Expira', value: selected.expires },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--gray-700, #374151)' }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* Result message */}
            {result === 'success' && (
              <div style={{
                background: '#D8F3DC',
                color: '#1B4332',
                borderRadius: 10,
                padding: '12px',
                textAlign: 'center',
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 12,
                fontFamily: 'Plus Jakarta Sans'
              }}>
                ✅ Ticket consumido exitosamente
              </div>
            )}

            {/* Actions */}
            {selected.status === 'activo' && result !== 'success' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  onClick={handleConsume}
                  disabled={validating}
                  style={{
                    background: validating ? 'var(--gray-200)' : 'var(--green-mid)',
                    color: validating ? 'var(--gray-400)' : '#fff',
                    border: 'none',
                    borderRadius: 10,
                    padding: '12px',
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: validating ? 'not-allowed' : 'pointer',
                    fontFamily: 'Plus Jakarta Sans',
                    transition: 'all 0.2s'
                  }}
                >
                  {validating ? '⏳ Procesando...' : '✓ Marcar como Consumido'}
                </button>
                <button style={{
                  background: 'transparent',
                  color: '#E63946',
                  border: '1.5px solid #E63946',
                  borderRadius: 10,
                  padding: '10px',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans'
                }}>
                  ✗ Rechazar
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}