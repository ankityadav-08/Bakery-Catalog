import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { HiOutlineMapPin, HiOutlineCheck } from 'react-icons/hi2'
import AdminLayout from '../components/layout/AdminLayout'
import LoadingSpinner from '../components/common/LoadingSpinner'
import MapEmbed from '../components/home/MapEmbed'
import { useSettings, updateSettings } from '../hooks/useSettings'

export default function AdminSettings() {
  const { settings, loading } = useSettings()
  const [form, setForm] = useState(settings)
  const [saving, setSaving] = useState(false)
  const [locating, setLocating] = useState(false)

  // Sync local form state once the live settings finish loading (or change elsewhere).
  useEffect(() => {
    setForm(settings)
  }, [settings.id, settings.updated_at])

  const handleChange = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Location is not supported on this device/browser.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        handleChange('latitude', pos.coords.latitude)
        handleChange('longitude', pos.coords.longitude)
        toast.success('Location captured — remember to save.')
        setLocating(false)
      },
      () => {
        toast.error('Could not get your location. Please enter coordinates manually.')
        setLocating(false)
      }
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateSettings({
        shop_name: form.shop_name,
        address: form.address,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        phone: form.phone,
        email: form.email,
        hours: form.hours,
      })
      toast.success('Shop details updated')
    } catch (err) {
      console.error(err)
      toast.error('Could not save changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout title="Shop & Location">
        <LoadingSpinner size="lg" label="Loading settings…" />
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Shop & Location">
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="card-surface p-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
              Shop Name
            </label>
            <input
              type="text"
              value={form.shop_name}
              onChange={(e) => handleChange('shop_name', e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
              Address
            </label>
            <textarea
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
              rows={2}
              className="input-field resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                value={form.latitude}
                onChange={(e) => handleChange('latitude', e.target.value)}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                value={form.longitude}
                onChange={(e) => handleChange('longitude', e.target.value)}
                className="input-field"
                required
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locating}
            className="btn-secondary !py-2 !px-4 text-xs w-fit"
          >
            <HiOutlineMapPin className="h-4 w-4" />
            {locating ? 'Locating…' : 'Use My Current Location'}
          </button>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Phone
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="input-field"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
              Hours
            </label>
            <input
              type="text"
              value={form.hours}
              onChange={(e) => handleChange('hours', e.target.value)}
              className="input-field"
              placeholder="e.g. Tue – Sun · 8:00 AM – 9:00 PM"
              required
            />
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full">
            <HiOutlineCheck className="h-4 w-4" />
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </form>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-wide text-crust/45 dark:text-flour/45">Live Preview</p>
          <MapEmbed latitude={form.latitude} longitude={form.longitude} address={form.address} />
          <p className="text-xs text-crust/40 dark:text-flour/40">
            This is exactly what visitors will see in the "Visit" section on your site. The map defaults to
            Patna until you change the coordinates above.
          </p>
        </div>
      </div>
    </AdminLayout>
  )
}
