'use client'

import { useState } from 'react'

const weeklyData = [
  { day: 'Lun', sales: 420, tickets: 52 },
  { day: 'Mar', sales: 380, tickets: 47 },
  { day: 'Mié', sales: 510, tickets: 63 },
  { day: 'Jue', sales: 460, tickets: 57 },
  { day: 'Vie', sales: 680, tickets: 84 },
  { day: 'Sáb', sales: 120, tickets: 15 },
  { day: 'Dom', sales: 0, tickets: 0 },
]

const topUsers = [
  { name: 'Carlos Martínez', dept: 'Ingeniería', consumed: 18, amount: 144.00 },
  { name: 'María Rodríguez', dept: 'Administración', consumed: 15, amount: 120.00 },
  { name: 'Juan García', dept: 'Sistemas', consumed: 14, amount: 112.00 },
  { name: 'Ana López', dept: 'Contabilidad', consumed: 12, amount: 96.00 },
  { name: 'Pedro González', dept: 'RRHH', consumed: 11, amount: 88.00 },
]

const debtUsers = [
  { name: 'Luis Torres', dept: 'Docente - Matemáticas', amount: 64.00, status: 'pendiente' },
  { name: 'Sara Vega', dept: 'Docente - Física', amount: 48.00, status: 'pendiente' },
  { name: 'Roberto Díaz', dept: 'Docente - Historia', amount: 32.00, status: 'pagado' },
  { name: 'Carmen Ríos', dept: 'Docente - Arte', amount: 24.00, status: 'pagado' },
  { name: 'Felipe Mora', dept: 'Docente - Educación Física', amount: 80.00, status: 'pendiente' },
]

export default function ReportesPage() {
  const [period, setPeriod] = useState('semana')
  const maxSales = Math.max(...weeklyData.map(d => d.sales))

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 24, fontWeight: 800 }}>Reportes</h2>
          <p style={{ color: 'var(--gray-400)', fontSize: 14, marginTop: 4 }}>Análisis de ventas y consumo</p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['hoy', 'semana', 'mes'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '7px 14px',
              borderRadius: 8,
              border: `1.5px solid ${period === p ? 'var(--green-mid)' : 'var(--gray-200)'}`,
              background: period === p ? 'var(--green-pale)' : 'var(--white)',
              color: period === p ? 'var(--green-dark)' : 'var(--gray-400)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans',
              textTransform: 'capitalize'
            }}>{p === 'hoy' ? 'Hoy' : p === 'semana' ? 'Esta semana' : 'Este mes'}</button>
          ))}
          <button style={{
            padding: '7px 14px',
            borderRadius: 8,
            border: '1.5px solid var(--orange)',
            background: '#FFF3E8',
            color: 'var(--orange-dark)',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'Plus Jakarta Sans',
            display: 'flex',
            alignItems: 'center',
            gap: 5
          }}>
            📊 Exportar para RRHH
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total Ventas', value: 'S/ 2,570.00', icon: '💰', color: 'var(--green-mid)' },
          { label: 'Tickets Emitidos', value: '318', icon: '🎫', color: 'var(--orange)' },
          { label: 'Deuda Postpago', value: 'S/ 208.00', icon: '⚠️', color: '#E63946' },
        ].map(k => (
          <div key={k.label} style={{
            background: 'var(--white)',
            borderRadius: 12,
            border: '1px solid var(--gray-200)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 14
          }}>
            <div style={{ fontSize: 28 }}>{k.icon}</div>
            <div>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', fontWeight: 500 }}>{k.label}</p>
              <p style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 20, color: k.color }}>{k.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginBottom: 16 }}>

        {/* Weekly bar chart */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 14,
          border: '1px solid var(--gray-200)',
          padding: '22px 24px'
        }}>
          <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Ventas de la Semana</h3>
          <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 20 }}>Ingresos diarios en soles</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 160 }}>
            {weeklyData.map(d => {
              const h = maxSales > 0 ? (d.sales / maxSales) * 140 : 0
              return (
                <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--green-mid)' }}>
                    {d.sales > 0 ? `S/${d.sales}` : ''}
                  </span>
                  <div style={{
                    width: '100%',
                    height: `${Math.max(h, 4)}px`,
                    background: d.sales > 0 ? 'linear-gradient(to top, var(--green-dark), var(--green-light))' : 'var(--gray-100)',
                    borderRadius: '5px 5px 0 0',
                    minHeight: 4
                  }} />
                  <span style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 600 }}>{d.day}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top users */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 14,
          border: '1px solid var(--gray-200)',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--gray-100)' }}>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 15 }}>Top Consumidores</h3>
          </div>
          {topUsers.map((u, i) => (
            <div key={u.name} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '11px 20px',
              borderBottom: '1px solid var(--gray-100)'
            }}>
              <span style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : 'var(--gray-100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                fontWeight: 800,
                color: i < 3 ? '#fff' : 'var(--gray-400)',
                flexShrink: 0
              }}>
                {i + 1}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)' }}>{u.name}</p>
                <p style={{ fontSize: 11, color: 'var(--gray-400)' }}>{u.dept} · {u.consumed} consumos</p>
              </div>
              <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 13, color: 'var(--green-dark)' }}>
                S/ {u.amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Postpago debt table */}
      <div style={{
        background: 'var(--white)',
        borderRadius: 14,
        border: '1px solid var(--gray-200)',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 15 }}>Deuda Acumulada — Postpago</h3>
          <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>Docentes con consumo pendiente</span>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--gray-50)' }}>
              {['Nombre', 'Departamento', 'Monto', 'Estado', 'Acciones'].map(h => (
                <th key={h} style={{ padding: '10px 20px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'Plus Jakarta Sans' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {debtUsers.map((u, i) => (
              <tr key={u.name} style={{ borderBottom: '1px solid var(--gray-100)', background: i % 2 === 0 ? 'var(--white)' : 'var(--gray-50)' }}>
                <td style={{ padding: '12px 20px', fontSize: 13, fontWeight: 600 }}>{u.name}</td>
                <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--gray-600)' }}>{u.dept}</td>
                <td style={{ padding: '12px 20px', fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 14, color: u.status === 'pendiente' ? '#E63946' : 'var(--green-mid)' }}>
                  S/ {u.amount.toFixed(2)}
                </td>
                <td style={{ padding: '12px 20px' }}>
                  <span style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '3px 9px',
                    borderRadius: 99,
                    background: u.status === 'pendiente' ? '#FFE4E4' : '#D8F3DC',
                    color: u.status === 'pendiente' ? '#B91C1C' : '#1B4332',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}>
                    {u.status}
                  </span>
                </td>
                <td style={{ padding: '12px 20px' }}>
                  {u.status === 'pendiente' && (
                    <button style={{
                      background: 'var(--green-pale)',
                      color: 'var(--green-dark)',
                      border: 'none',
                      borderRadius: 7,
                      padding: '5px 12px',
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}>Marcar pagado</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}