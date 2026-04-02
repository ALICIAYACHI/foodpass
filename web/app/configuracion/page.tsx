'use client'

import { useState } from 'react'

export default function ConfiguracionPage() {
  const [tab, setTab] = useState('general')
  const [ticketExpiry, setTicketExpiry] = useState(true)
  const [expiryDays, setExpiryDays] = useState(2)
  const [ticketFormat, setTicketFormat] = useState('qr')
  const [allowReprint, setAllowReprint] = useState(false)
  const [socketConnected] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { key: 'general', label: '🏢 General' },
    { key: 'tickets', label: '🎫 Tickets' },
    { key: 'notificaciones', label: '🔔 Notificaciones' },
    { key: 'integraciones', label: '🔌 Integraciones' },
  ]

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 24, fontWeight: 800 }}>Configuración</h2>
        <p style={{ color: 'var(--gray-400)', fontSize: 14, marginTop: 4 }}>Ajustes del sistema para tu institución</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, background: 'var(--white)', padding: 5, borderRadius: 12, border: '1px solid var(--gray-200)', marginBottom: 22, width: 'fit-content' }}>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 600,
              fontFamily: 'Plus Jakarta Sans',
              background: tab === t.key ? 'var(--green-mid)' : 'transparent',
              color: tab === t.key ? '#fff' : 'var(--gray-400)',
              transition: 'all 0.15s'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 14, border: '1px solid var(--gray-200)', padding: '28px' }}>

        {/* General */}
        {tab === 'general' && (
          <div>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 16, marginBottom: 22 }}>Información de la Institución</h3>
            {[
              { label: 'Nombre de la institución', placeholder: 'FoodPass Management', type: 'text' },
              { label: 'Zona horaria', placeholder: 'America/Lima (UTC-5)', type: 'text' },
              { label: 'Correo de contacto', placeholder: 'admin@institución.pe', type: 'email' },
            ].map(field => (
              <div key={field.label} style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700, #374151)', display: 'block', marginBottom: 6 }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: 9,
                    border: '1.5px solid var(--gray-200)', fontSize: 13, outline: 'none',
                    fontFamily: 'DM Sans', background: 'var(--gray-50)'
                  }}
                />
              </div>
            ))}
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700, #374151)', display: 'block', marginBottom: 6 }}>
                Logo de la institución
              </label>
              <div style={{
                border: '2px dashed var(--gray-200)',
                borderRadius: 10,
                padding: '30px',
                textAlign: 'center',
                cursor: 'pointer',
                background: 'var(--gray-50)'
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>🖼️</div>
                <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>Arrastra tu logo aquí o <span style={{ color: 'var(--green-mid)', fontWeight: 600 }}>haz clic para subir</span></p>
                <p style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>PNG, JPG hasta 2MB</p>
              </div>
            </div>
          </div>
        )}

        {/* Tickets */}
        {tab === 'tickets' && (
          <div>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 16, marginBottom: 22 }}>Configuración de Tickets</h3>

            {/* Expiry toggle */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--gray-50)', borderRadius: 10, marginBottom: 14 }}>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-800)' }}>Tickets con fecha de caducidad</p>
                <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 2 }}>Los tickets expirarán después del tiempo configurado</p>
              </div>
              <button
                onClick={() => setTicketExpiry(!ticketExpiry)}
                style={{ width: 48, height: 26, borderRadius: 99, border: 'none', cursor: 'pointer', background: ticketExpiry ? 'var(--green-light)' : 'var(--gray-200)', position: 'relative', transition: 'background 0.2s' }}
              >
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: ticketExpiry ? 25 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </button>
            </div>

            {ticketExpiry && (
              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700, #374151)', display: 'block', marginBottom: 6 }}>
                  Días de vigencia
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <input
                    type="number"
                    value={expiryDays}
                    onChange={e => setExpiryDays(parseInt(e.target.value))}
                    min={1}
                    max={30}
                    style={{ width: 80, padding: '9px 12px', borderRadius: 9, border: '1.5px solid var(--gray-200)', fontSize: 14, fontWeight: 700, fontFamily: 'Plus Jakarta Sans', textAlign: 'center' }}
                  />
                  <span style={{ fontSize: 13, color: 'var(--gray-400)' }}>días después de la compra</span>
                </div>
              </div>
            )}

            {/* Format */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700, #374151)', display: 'block', marginBottom: 10 }}>
                Formato de identificador
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { key: 'qr', label: '📱 Código QR', desc: 'Escaneo rápido con cámara' },
                  { key: 'barcode', label: '▐▌▐ Código de Barras', desc: 'Compatible con lectores físicos' },
                  { key: 'alpha', label: '🔤 Alfanumérico', desc: 'Código de 6 caracteres' },
                ].map(opt => (
                  <div
                    key={opt.key}
                    onClick={() => setTicketFormat(opt.key)}
                    style={{
                      flex: 1,
                      padding: '14px',
                      borderRadius: 10,
                      border: `2px solid ${ticketFormat === opt.key ? 'var(--green-mid)' : 'var(--gray-200)'}`,
                      background: ticketFormat === opt.key ? 'var(--green-pale)' : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s'
                    }}
                  >
                    <p style={{ fontSize: 13, fontWeight: 700, color: ticketFormat === opt.key ? 'var(--green-dark)' : 'var(--gray-600)', marginBottom: 4 }}>{opt.label}</p>
                    <p style={{ fontSize: 11, color: 'var(--gray-400)' }}>{opt.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reprint */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--gray-50)', borderRadius: 10 }}>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-800)' }}>Permitir reimpresión de ticket físico</p>
                <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 2 }}>El cajero podrá reimprimir tickets desde el dashboard</p>
              </div>
              <button
                onClick={() => setAllowReprint(!allowReprint)}
                style={{ width: 48, height: 26, borderRadius: 99, border: 'none', cursor: 'pointer', background: allowReprint ? 'var(--green-light)' : 'var(--gray-200)', position: 'relative', transition: 'background 0.2s' }}
              >
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: allowReprint ? 25 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </button>
            </div>
          </div>
        )}

        {/* Notificaciones */}
        {tab === 'notificaciones' && (
          <div>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 16, marginBottom: 22 }}>Notificaciones</h3>
            {[
              { label: 'Nuevo ticket consumido', desc: 'Notificar cuando un ticket sea marcado como usado' },
              { label: 'Stock bajo', desc: 'Alertar cuando el stock de un producto sea menor a 10' },
              { label: 'Ticket rechazado', desc: 'Notificar cuando se intente usar un ticket inválido' },
              { label: 'Nueva venta presencial', desc: 'Notificar ventas registradas desde POS' },
            ].map((n, i) => (
              <div key={n.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: i < 3 ? '1px solid var(--gray-100)' : 'none' }}>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-800)' }}>{n.label}</p>
                  <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 2 }}>{n.desc}</p>
                </div>
                <div style={{ width: 48, height: 26, borderRadius: 99, background: 'var(--green-light)', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: 25, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Integraciones */}
        {tab === 'integraciones' && (
          <div>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 16, marginBottom: 22 }}>Integraciones</h3>

            {/* Yape */}
            <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: '20px', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: '#7B2FBE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📱</div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>Yape API</p>
                  <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>Pagos digitales con Yape</p>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99, background: '#FFE4E4', color: '#B91C1C' }}>No configurado</span>
              </div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 6 }}>API Key</label>
              <input type="password" placeholder="yk_live_••••••••••••••••••••••" style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1.5px solid var(--gray-200)', fontSize: 13, fontFamily: 'DM Sans', background: 'var(--white)' }} />
            </div>

            {/* Socket.IO */}
            <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--green-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>⚡</div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>Socket.IO</p>
                  <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>Tiempo real — actualizaciones instantáneas</p>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: socketConnected ? '#22C55E' : '#E63946' }} className={socketConnected ? 'pulse-dot' : ''} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: socketConnected ? '#22C55E' : '#E63946' }}>
                    {socketConnected ? 'Conectado' : 'Desconectado'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save button */}
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          {saved && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--green-mid)', fontWeight: 600 }}>
              ✅ Guardado exitosamente
            </div>
          )}
          <button
            onClick={handleSave}
            style={{
              background: 'var(--green-mid)',
              color: '#fff',
              border: 'none',
              borderRadius: 9,
              padding: '10px 24px',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans'
            }}
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  )
}