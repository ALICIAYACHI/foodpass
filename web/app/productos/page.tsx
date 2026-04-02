'use client'

import { useState } from 'react'

const initialProducts = [
  { id: 1, name: 'Menú Almuerzo A', category: 'Menú', price: 8.00, stock: 45, active: true, needsTicket: true, emoji: '🍽️' },
  { id: 2, name: 'Menú Almuerzo B', category: 'Menú', price: 8.50, stock: 32, active: true, needsTicket: true, emoji: '🐟' },
  { id: 3, name: 'Menú Vegetariano', category: 'Menú', price: 7.00, stock: 18, active: true, needsTicket: true, emoji: '🥗' },
  { id: 4, name: 'Desayuno Completo', category: 'Menú', price: 5.50, stock: 20, active: false, needsTicket: true, emoji: '🍳' },
  { id: 5, name: 'Café con Leche', category: 'Bebida', price: 2.50, stock: 80, active: true, needsTicket: false, emoji: '☕' },
  { id: 6, name: 'Jugo Natural', category: 'Bebida', price: 3.00, stock: 60, active: true, needsTicket: false, emoji: '🥤' },
  { id: 7, name: 'Gaseosa 355ml', category: 'Bebida', price: 2.00, stock: 120, active: true, needsTicket: false, emoji: '🥫' },
  { id: 8, name: 'Sándwich Jamón', category: 'Snack', price: 4.50, stock: 25, active: true, needsTicket: false, emoji: '🥪' },
]

export default function ProductosPage() {
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Menú', price: '', stock: '', needsTicket: true, emoji: '🍽️' })

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  const toggleActive = (id: number) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p))
  }

  const handleAdd = () => {
    if (!newProduct.name || !newProduct.price) return
    setProducts(prev => [...prev, {
      id: Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock) || 0,
      active: true,
      needsTicket: newProduct.needsTicket,
      emoji: newProduct.emoji
    }])
    setShowModal(false)
    setNewProduct({ name: '', category: 'Menú', price: '', stock: '', needsTicket: true, emoji: '🍽️' })
  }

  const categoryColors: Record<string, { bg: string; color: string }> = {
    'Menú': { bg: 'var(--green-pale)', color: 'var(--green-dark)' },
    'Bebida': { bg: '#DBEAFE', color: '#1E40AF' },
    'Snack': { bg: '#FEF3C7', color: '#92400E' },
  }

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 24, fontWeight: 800 }}>Productos</h2>
        <p style={{ color: 'var(--gray-400)', fontSize: 14, marginTop: 4 }}>Gestiona el catálogo de tu comedor</p>
      </div>

      {/* Top bar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 340 }}>
          <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} width="15" height="15" fill="none" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar productos..."
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              borderRadius: 9,
              border: '1.5px solid var(--gray-200)',
              fontSize: 13,
              outline: 'none',
              fontFamily: 'DM Sans',
              background: 'var(--white)'
            }}
          />
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{
            background: 'var(--orange)',
            color: '#fff',
            border: 'none',
            borderRadius: 9,
            padding: '9px 18px',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'Plus Jakarta Sans',
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}
        >
          + Nuevo Producto
        </button>
      </div>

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
              {['Producto', 'Categoría', 'Precio', 'Stock', 'Requiere Ticket', 'Estado', 'Acciones'].map(h => (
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
            {filtered.map((product, i) => {
              const cat = categoryColors[product.category] || { bg: '#eee', color: '#333' }
              return (
                <tr key={product.id} style={{
                  borderBottom: '1px solid var(--gray-100)',
                  background: i % 2 === 0 ? 'var(--white)' : 'var(--gray-50)',
                  opacity: product.active ? 1 : 0.55
                }}>
                  <td style={{ padding: '13px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }}>{product.emoji}</span>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{product.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: cat.bg, color: cat.color }}>
                      {product.category}
                    </span>
                  </td>
                  <td style={{ padding: '13px 16px', fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 14 }}>
                    S/ {product.price.toFixed(2)}
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{
                      fontSize: 13, fontWeight: 700,
                      color: product.stock > 30 ? 'var(--green-mid)' : product.stock > 10 ? '#D97706' : '#E63946'
                    }}>
                      {product.stock}
                    </span>
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: 99,
                      background: product.needsTicket ? 'var(--green-pale)' : 'var(--gray-100)',
                      color: product.needsTicket ? 'var(--green-dark)' : 'var(--gray-400)'
                    }}>
                      {product.needsTicket ? 'Sí' : 'No'}
                    </span>
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <button
                      onClick={() => toggleActive(product.id)}
                      style={{
                        width: 44,
                        height: 24,
                        borderRadius: 99,
                        border: 'none',
                        cursor: 'pointer',
                        background: product.active ? 'var(--green-light)' : 'var(--gray-200)',
                        position: 'relative',
                        transition: 'background 0.2s'
                      }}
                    >
                      <div style={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        background: '#fff',
                        position: 'absolute',
                        top: 3,
                        left: product.active ? 23 : 3,
                        transition: 'left 0.2s',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                      }} />
                    </button>
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={{
                        background: 'var(--gray-100)',
                        border: 'none',
                        borderRadius: 7,
                        padding: '5px 10px',
                        fontSize: 12,
                        cursor: 'pointer',
                        color: 'var(--gray-600)'
                      }}>✏️ Editar</button>
                      <button style={{
                        background: '#FFE4E4',
                        border: 'none',
                        borderRadius: 7,
                        padding: '5px 10px',
                        fontSize: 12,
                        cursor: 'pointer',
                        color: '#B91C1C'
                      }}>🗑️</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100
        }}>
          <div style={{
            background: 'var(--white)',
            borderRadius: 16,
            padding: '28px',
            width: 420,
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 17 }}>Nuevo Producto</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: 'var(--gray-400)' }}>✕</button>
            </div>

            {[
              { label: 'Nombre del producto', key: 'name', type: 'text', placeholder: 'Ej: Menú Almuerzo C' },
              { label: 'Precio (S/)', key: 'price', type: 'number', placeholder: '0.00' },
              { label: 'Stock inicial', key: 'stock', type: 'number', placeholder: '0' },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 5 }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={(newProduct as any)[field.key]}
                  onChange={e => setNewProduct(prev => ({ ...prev, [field.key]: e.target.value }))}
                  style={{
                    width: '100%', padding: '9px 12px', borderRadius: 8,
                    border: '1.5px solid var(--gray-200)', fontSize: 13,
                    outline: 'none', fontFamily: 'DM Sans'
                  }}
                />
              </div>
            ))}

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 5 }}>Categoría</label>
              <select
                value={newProduct.category}
                onChange={e => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1.5px solid var(--gray-200)', fontSize: 13, fontFamily: 'DM Sans' }}
              >
                <option>Menú</option>
                <option>Bebida</option>
                <option>Snack</option>
              </select>
            </div>

            <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="checkbox"
                id="needsTicket"
                checked={newProduct.needsTicket}
                onChange={e => setNewProduct(prev => ({ ...prev, needsTicket: e.target.checked }))}
              />
              <label htmlFor="needsTicket" style={{ fontSize: 13, fontWeight: 500, color: 'var(--gray-700, #374151)', cursor: 'pointer' }}>
                ¿Requiere ticket para retirar?
              </label>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setShowModal(false)} style={{
                flex: 1, padding: '10px', borderRadius: 9, border: '1.5px solid var(--gray-200)',
                background: 'transparent', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: 'var(--gray-600)'
              }}>Cancelar</button>
              <button onClick={handleAdd} style={{
                flex: 1, padding: '10px', borderRadius: 9, border: 'none',
                background: 'var(--green-mid)', color: '#fff', cursor: 'pointer',
                fontSize: 13, fontWeight: 700, fontFamily: 'Plus Jakarta Sans'
              }}>Agregar Producto</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}