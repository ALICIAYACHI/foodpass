'use client'

import { useState } from 'react'

const menuProducts = [
  { id: 1, name: 'Menú Almuerzo A', desc: 'Arroz, pollo, ensalada', price: 8.00, stock: 45, category: 'menu', emoji: '🍽️', needsTicket: true },
  { id: 2, name: 'Menú Almuerzo B', desc: 'Arroz, pescado, sopa', price: 8.50, stock: 32, category: 'menu', emoji: '🐟', needsTicket: true },
  { id: 3, name: 'Menú Vegetariano', desc: 'Arroz, tofu, verduras', price: 7.00, stock: 18, category: 'menu', emoji: '🥗', needsTicket: true },
  { id: 4, name: 'Desayuno Completo', desc: 'Pan, huevo, café', price: 5.50, stock: 20, category: 'menu', emoji: '🍳', needsTicket: true },
]

const snackProducts = [
  { id: 5, name: 'Café con Leche', desc: 'Café caliente con leche', price: 2.50, stock: 80, category: 'snack', emoji: '☕', needsTicket: false },
  { id: 6, name: 'Jugo Natural', desc: 'Fruta del día', price: 3.00, stock: 60, category: 'snack', emoji: '🥤', needsTicket: false },
  { id: 7, name: 'Gaseosa', desc: '355ml fría', price: 2.00, stock: 120, category: 'snack', emoji: '🥫', needsTicket: false },
  { id: 8, name: 'Sándwich Jamón', desc: 'Pan, jamón, queso', price: 4.50, stock: 25, category: 'snack', emoji: '🥪', needsTicket: false },
  { id: 9, name: 'Galletas', desc: 'Paquete surtido', price: 1.50, stock: 200, category: 'snack', emoji: '🍪', needsTicket: false },
  { id: 10, name: 'Agua Mineral', desc: '600ml', price: 1.00, stock: 150, category: 'snack', emoji: '💧', needsTicket: false },
]

type CartItem = { id: number; name: string; price: number; qty: number; needsTicket: boolean; emoji: string }

export default function POSPage() {
  const [tab, setTab] = useState<'menu' | 'snack'>('menu')
  const [cart, setCart] = useState<CartItem[]>([])
  const [userType, setUserType] = useState<'vincular' | 'anonimo'>('vincular')
  const [payment, setPayment] = useState<'efectivo' | 'tarjeta' | 'yape'>('efectivo')
  const [userSearch, setUserSearch] = useState('')
  const [saleSuccess, setSaleSuccess] = useState(false)

  const products = tab === 'menu' ? menuProducts : snackProducts

  const addToCart = (product: typeof menuProducts[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1, needsTicket: product.needsTicket, emoji: product.emoji }]
    })
  }

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id)
      if (existing && existing.qty > 1) return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i)
      return prev.filter(i => i.id !== id)
    })
  }

  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0)
  const hasMenuItems = cart.some(i => i.needsTicket)

  const handleSale = () => {
    setSaleSuccess(true)
    setTimeout(() => {
      setSaleSuccess(false)
      setCart([])
      setUserSearch('')
    }, 2500)
  }

  return (
    <div style={{ maxWidth: 1200 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 24, fontWeight: 800 }}>
          POS — Venta Presencial
        </h2>
        <p style={{ color: 'var(--gray-400)', fontSize: 14, marginTop: 4 }}>
          Registra ventas en ventanilla para usuarios que pagan directamente
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16, alignItems: 'start' }}>

        {/* Products */}
        <div>
          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: 4,
            background: 'var(--white)',
            padding: 6,
            borderRadius: 12,
            border: '1px solid var(--gray-200)',
            marginBottom: 16,
            width: 'fit-content'
          }}>
            {[
              { key: 'menu', label: '🍽️ Menú / Almuerzo' },
              { key: 'snack', label: '☕ Snacks & Bebidas' }
            ].map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key as any)}
                style={{
                  padding: '8px 18px',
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

          {tab === 'snack' && (
            <div style={{
              background: '#FFF3CD',
              color: '#856404',
              borderRadius: 10,
              padding: '10px 14px',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              ⚡ Entrega Inmediata — Estos productos no generan ticket
            </div>
          )}

          {tab === 'menu' && (
            <div style={{
              background: 'var(--green-pale)',
              color: 'var(--green-dark)',
              borderRadius: 10,
              padding: '10px 14px',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              🎫 Los productos de menú generarán un ticket vinculado al usuario
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12
          }}>
            {products.map(product => (
              <div
                key={product.id}
                style={{
                  background: 'var(--white)',
                  borderRadius: 12,
                  border: '1px solid var(--gray-200)',
                  padding: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 10, textAlign: 'center' }}>{product.emoji}</div>
                <p style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 13, color: 'var(--gray-800)', marginBottom: 3 }}>
                  {product.name}
                </p>
                <p style={{ fontSize: 11, color: 'var(--gray-400)', marginBottom: 10 }}>{product.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 15, color: 'var(--green-dark)' }}>
                    S/ {product.price.toFixed(2)}
                  </span>
                  <span style={{
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '2px 7px',
                    borderRadius: 99,
                    background: product.stock > 30 ? 'var(--green-pale)' : '#FFF3CD',
                    color: product.stock > 30 ? 'var(--green-dark)' : '#856404'
                  }}>
                    {product.stock} uds
                  </span>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  style={{
                    width: '100%',
                    background: 'var(--orange)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '8px',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans'
                  }}
                >
                  + Agregar
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 14,
          border: '1px solid var(--gray-200)',
          padding: '20px',
          position: 'sticky',
          top: 80
        }}>
          <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>
            🛒 Resumen de Venta
          </h3>

          {/* Cart items */}
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--gray-400)' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🛒</div>
              <p style={{ fontSize: 13 }}>Agrega productos al carrito</p>
            </div>
          ) : (
            <div style={{ marginBottom: 16 }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 0',
                  borderBottom: '1px solid var(--gray-100)'
                }}>
                  <span style={{ fontSize: 20 }}>{item.emoji}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)' }}>{item.name}</p>
                    <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>S/ {item.price.toFixed(2)}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button onClick={() => removeFromCart(item.id)} style={{
                      width: 24, height: 24, borderRadius: '50%', border: '1.5px solid var(--gray-200)',
                      background: 'none', cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>−</button>
                    <span style={{ fontSize: 13, fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{item.qty}</span>
                    <button onClick={() => addToCart({ ...item, stock: 99, desc: '', category: '', needsTicket: item.needsTicket } as any)} style={{
                      width: 24, height: 24, borderRadius: '50%', border: 'none',
                      background: 'var(--orange)', color: '#fff', cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>+</button>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green-dark)', minWidth: 50, textAlign: 'right' }}>
                    S/ {(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {cart.length > 0 && (
            <>
              {/* User type */}
              <div style={{ marginBottom: 14 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--gray-400)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Cliente
                </p>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                    { key: 'vincular', label: 'Vincular a usuario' },
                    { key: 'anonimo', label: 'Venta anónima' }
                  ].map(opt => (
                    <button
                      key={opt.key}
                      onClick={() => setUserType(opt.key as any)}
                      style={{
                        flex: 1,
                        padding: '8px 6px',
                        borderRadius: 8,
                        border: `1.5px solid ${userType === opt.key ? 'var(--green-mid)' : 'var(--gray-200)'}`,
                        background: userType === opt.key ? 'var(--green-pale)' : 'transparent',
                        color: userType === opt.key ? 'var(--green-dark)' : 'var(--gray-400)',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: 'Plus Jakarta Sans'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {userType === 'vincular' && (
                  <input
                    value={userSearch}
                    onChange={e => setUserSearch(e.target.value)}
                    placeholder="Buscar nombre o ID..."
                    style={{
                      width: '100%',
                      marginTop: 8,
                      padding: '8px 12px',
                      borderRadius: 8,
                      border: '1.5px solid var(--gray-200)',
                      fontSize: 13,
                      outline: 'none',
                      fontFamily: 'DM Sans'
                    }}
                  />
                )}
              </div>

              {/* Payment */}
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--gray-400)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Método de Pago
                </p>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                    { key: 'efectivo', label: '💵 Efectivo' },
                    { key: 'tarjeta', label: '💳 Tarjeta' },
                    { key: 'yape', label: '📱 Yape' }
                  ].map(opt => (
                    <button
                      key={opt.key}
                      onClick={() => setPayment(opt.key as any)}
                      style={{
                        flex: 1,
                        padding: '8px 4px',
                        borderRadius: 8,
                        border: `1.5px solid ${payment === opt.key ? 'var(--orange)' : 'var(--gray-200)'}`,
                        background: payment === opt.key ? '#FFF3E8' : 'transparent',
                        color: payment === opt.key ? 'var(--orange-dark)' : 'var(--gray-400)',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: 'Plus Jakarta Sans'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ticket notice */}
              {hasMenuItems && (
                <div style={{
                  background: 'var(--green-pale)',
                  color: 'var(--green-dark)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontSize: 11,
                  fontWeight: 600,
                  marginBottom: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  🎫 Se generará ticket para los productos de menú
                </div>
              )}

              {/* Total */}
              <div style={{
                borderTop: '2px solid var(--gray-200)',
                paddingTop: 14,
                marginBottom: 14,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 15 }}>Total</span>
                <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 22, color: 'var(--green-dark)' }}>
                  S/ {total.toFixed(2)}
                </span>
              </div>

              {saleSuccess ? (
                <div style={{
                  background: '#D8F3DC',
                  color: '#1B4332',
                  borderRadius: 10,
                  padding: '14px',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: 14,
                  fontFamily: 'Plus Jakarta Sans'
                }}>
                  ✅ Venta registrada exitosamente
                </div>
              ) : (
                <button
                  onClick={handleSale}
                  style={{
                    width: '100%',
                    background: 'var(--green-mid)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 10,
                    padding: '14px',
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans',
                    letterSpacing: '0.02em'
                  }}
                >
                  Registrar Venta
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}