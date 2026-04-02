'use client'

import { useState, useEffect } from 'react'

const kpis = [
  {
    label: 'Ventas Totales',
    value: 'S/ 2,450.50',
    change: '+12%',
    positive: true,
    icon: '💰',
    color: 'var(--green-mid)'
  },
  {
    label: 'Tickets Hoy',
    value: '234',
    change: '+8%',
    positive: true,
    icon: '🎫',
    color: 'var(--orange)'
  },
  {
    label: 'Usuarios Activos',
    value: '156',
    change: '-2%',
    positive: false,
    icon: '👥',
    color: 'var(--green-light)'
  },
  {
    label: 'Deuda Postpago',
    value: 'S/ 340.00',
    change: '+5%',
    positive: false,
    icon: '📋',
    color: '#E63946'
  }
]

const liveEvents = [
  { id: 1, name: 'Carlos Martínez', product: 'Menú Almuerzo A', time: 'hace 2 min', status: 'consumido', avatar: '👨' },
  { id: 2, name: 'María Rodríguez', product: 'Jugo Natural', time: 'hace 5 min', status: 'activo', avatar: '👩' },
  { id: 3, name: 'Juan García', product: 'Sándwich Jamón', time: 'hace 8 min', status: 'consumido', avatar: '👨‍🦱' },
  { id: 4, name: 'Pedro González', product: 'Menú Almuerzo B', time: 'hace 12 min', status: 'consumido', avatar: '🧑' },
  { id: 5, name: 'Ana López', product: 'Café con Leche', time: 'hace 15 min', status: 'rechazado', avatar: '👩‍🦰' },
  { id: 6, name: 'Luis Torres', product: 'Menú Almuerzo A', time: 'hace 19 min', status: 'activo', avatar: '👱' },
]

const hourlyData = [
  { hour: '6am', sales: 8 },
  { hour: '7am', sales: 22 },
  { hour: '8am', sales: 35 },
  { hour: '9am', sales: 48 },
  { hour: '10am', sales: 18 },
  { hour: '11am', sales: 12 },
  { hour: '12pm', sales: 55 },
  { hour: '1pm', sales: 62 },
  { hour: '2pm', sales: 38 },
  { hour: '3pm', sales: 14 },
  { hour: '4pm', sales: 20 },
  { hour: '5pm', sales: 28 },
  { hour: '6pm', sales: 15 },
]

const statusConfig = {
  consumido: { label: 'Consumido', bg: '#D8F3DC', color: '#1B4332' },
  activo: { label: 'Activo', bg: '#FFF3CD', color: '#856404' },
  rechazado: { label: 'Rechazado', bg: '#FFE0E0', color: '#B91C1C' },
}

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const maxSales = Math.max(...hourlyData.map(d => d.sales))

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Page header */}
      <div style={{ marginBottom: 24 }} className="animate-fade-up">
        <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 26, fontWeight: 800, color: 'var(--gray-800)' }}>
          Buenos días 👋
        </h2>
        <p style={{ color: 'var(--gray-400)', marginTop: 4, fontSize: 14 }}>
          Aquí está el resumen de hoy en tu comedor
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16,
        marginBottom: 24
      }}>
        {kpis.map((kpi, i) => (
          <div
            key={kpi.label}
            className={`animate-fade-up delay-${i + 1}`}
            style={{
              background: 'var(--white)',
              borderRadius: 14,
              padding: '20px 22px',
              border: '1px solid var(--gray-200)',
              position: 'relative',
              overflow: 'hidden',
              opacity: mounted ? 1 : 0
            }}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background: kpi.color,
              borderRadius: '14px 14px 0 0'
            }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--gray-400)', fontWeight: 500, marginBottom: 6 }}>
                  {kpi.label}
                </p>
                <p style={{
                  fontFamily: 'Plus Jakarta Sans',
                  fontSize: 26,
                  fontWeight: 800,
                  color: 'var(--gray-800)',
                  lineHeight: 1
                }}>
                  {kpi.value}
                </p>
              </div>
              <div style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: kpi.color + '18',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20
              }}>
                {kpi.icon}
              </div>
            </div>
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{
                fontSize: 12,
                fontWeight: 700,
                color: kpi.positive ? 'var(--green-mid)' : 'var(--red, #E63946)'
              }}>
                {kpi.change}
              </span>
              <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>vs. último período</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 16 }}>

        {/* Live Feed */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 14,
          border: '1px solid var(--gray-200)',
          overflow: 'hidden'
        }} className="animate-fade-up">
          <div style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--gray-100)',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <span className="pulse-dot" style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#22C55E',
              display: 'inline-block'
            }} />
            <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 14 }}>
              EN VIVO
            </span>
            <span style={{
              marginLeft: 'auto',
              fontSize: 11,
              color: 'var(--gray-400)'
            }}>
              Actualizando...
            </span>
          </div>

          <div style={{ maxHeight: 360, overflowY: 'auto' }}>
            {liveEvents.map((event, i) => {
              const s = statusConfig[event.status as keyof typeof statusConfig]
              return (
                <div
                  key={event.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 20px',
                    borderBottom: '1px solid var(--gray-100)',
                    transition: 'background 0.15s'
                  }}
                  className="animate-slide-in"
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'var(--green-pale)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                    flexShrink: 0
                  }}>
                    {event.avatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)' }}>
                      {event.name}
                    </p>
                    <p style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 1 }}>
                      {event.product} · {event.time}
                    </p>
                  </div>
                  <span style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: 99,
                    background: s.bg,
                    color: s.color,
                    whiteSpace: 'nowrap',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}>
                    {s.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bar Chart */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 14,
          border: '1px solid var(--gray-200)',
          padding: '20px 24px'
        }} className="animate-fade-up">
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 15 }}>
              Ventas por Hora
            </h3>
            <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 3 }}>Hoy — {new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 200 }}>
            {hourlyData.map((d) => {
              const height = (d.sales / maxSales) * 180
              return (
                <div
                  key={d.hour}
                  style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
                >
                  <div
                    title={`${d.sales} ventas`}
                    style={{
                      width: '100%',
                      height: `${height}px`,
                      background: `linear-gradient(to top, var(--green-dark), var(--green-light))`,
                      borderRadius: '5px 5px 0 0',
                      transition: 'height 0.3s ease',
                      cursor: 'default',
                      minHeight: 4
                    }}
                  />
                  <span style={{ fontSize: 9, color: 'var(--gray-400)', whiteSpace: 'nowrap' }}>
                    {d.hour}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--green-mid)' }} />
            <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>Ventas (S/)</span>
          </div>
        </div>

      </div>
    </div>
  )
}