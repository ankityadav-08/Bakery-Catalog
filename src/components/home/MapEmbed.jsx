// Embeds a Google Map pinned to the shop's saved coordinates.
// Defaults to Patna until an admin updates the location in Admin → Shop & Location.
// Set VITE_GOOGLE_MAPS_EMBED_URL in .env for a full API-key-based embed instead (see README).
export default function MapEmbed({ latitude, longitude, address }) {
  const embedSrc =
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
    (latitude && longitude
      ? `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`
      : `https://maps.google.com/maps?q=${encodeURIComponent(address || 'Patna, Bihar, India')}&z=14&output=embed`)

  return (
    <div className="overflow-hidden rounded-3xl border border-crust/10 dark:border-white/10 shadow-soft">
      <iframe
        title="Bakery location map"
        src={embedSrc}
        width="100%"
        height="420"
        style={{ border: 0, filter: 'saturate(0.9) sepia(0.06)' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
