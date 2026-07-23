import { useEffect, useRef, useState } from 'react'
import { supabase } from '../supabase/client'

// Fallback used only if the shop_settings row hasn't been seeded yet
// (e.g. schema.sql wasn't run) — keeps the storefront from breaking.
export const DEFAULT_SETTINGS = {
  id: 1,
  shop_name: 'Crust & Crumb',
  address: 'Boring Road, Patna, Bihar 800001, India',
  latitude: 25.6127,
  longitude: 85.1228,
  phone: '+91 98765 43210',
  email: 'hello@crustandcrumb.in',
  hours: 'Tue – Sun · 8:00 AM – 9:00 PM',
}

export function useSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  // Each hook instance needs its own channel name — Supabase treats identical
  // channel names as the same channel, so two components mounting this hook
  // at once (e.g. Footer + ContactSection) would otherwise collide.
  const channelNameRef = useRef(`shop-settings-realtime-${Math.random().toString(36).slice(2)}`)

  useEffect(() => {
    let isMounted = true

    async function fetchSettings() {
      const { data, error } = await supabase.from('shop_settings').select('*').eq('id', 1).maybeSingle()
      if (!isMounted) return
      if (!error && data) setSettings(data)
      setLoading(false)
    }

    fetchSettings()

    const channel = supabase
      .channel(channelNameRef.current)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'shop_settings' }, (payload) => {
        if (isMounted) setSettings(payload.new)
      })
      .subscribe()

    return () => {
      isMounted = false
      supabase.removeChannel(channel)
    }
  }, [])

  return { settings, loading }
}

export async function updateSettings(payload) {
  const { error } = await supabase.from('shop_settings').update(payload).eq('id', 1)
  if (error) throw error
}
