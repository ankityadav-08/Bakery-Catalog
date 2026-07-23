import { useEffect, useRef, useState } from 'react'
import { supabase, PRODUCT_IMAGES_BUCKET } from '../supabase/client'

// Subscribes to the products table in real time (initial fetch + live changes).
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // Unique per hook instance — see the matching comment in useSettings.js for why.
  const channelNameRef = useRef(`products-realtime-${Math.random().toString(36).slice(2)}`)

  useEffect(() => {
    let isMounted = true

    async function fetchInitial() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (!isMounted) return
      if (error) {
        console.error(error)
        setError(error)
      } else {
        setProducts(data)
      }
      setLoading(false)
    }

    fetchInitial()

    const channel = supabase
      .channel(channelNameRef.current)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, (payload) => {
        setProducts((prev) => {
          if (payload.eventType === 'INSERT') {
            return [payload.new, ...prev.filter((p) => p.id !== payload.new.id)]
          }
          if (payload.eventType === 'UPDATE') {
            return prev.map((p) => (p.id === payload.new.id ? payload.new : p))
          }
          if (payload.eventType === 'DELETE') {
            return prev.filter((p) => p.id !== payload.old.id)
          }
          return prev
        })
      })
      .subscribe()

    return () => {
      isMounted = false
      supabase.removeChannel(channel)
    }
  }, [])

  return { products, loading, error }
}

// Uploads an array of File objects to Supabase Storage and returns their public URLs.
export async function uploadProductImages(files, productId) {
  const uploads = files.map(async (file) => {
    const path = `products/${productId}/${Date.now()}-${file.name}`
    const { error } = await supabase.storage.from(PRODUCT_IMAGES_BUCKET).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })
    if (error) throw error
    const { data } = supabase.storage.from(PRODUCT_IMAGES_BUCKET).getPublicUrl(path)
    return { url: data.publicUrl, path }
  })
  return Promise.all(uploads)
}

export async function deleteProductImage(path) {
  if (!path) return
  const { error } = await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove([path])
  if (error) console.warn('Could not delete image from storage:', error.message)
}

export async function createProduct(payload) {
  const { data, error } = await supabase.from('products').insert(payload).select().single()
  if (error) throw error
  return data.id
}

export async function updateProduct(id, payload) {
  const { error } = await supabase.from('products').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteProduct(id, images = []) {
  await Promise.all((images || []).map((img) => deleteProductImage(img.path)))
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}
