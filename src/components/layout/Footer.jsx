import { GiWheat } from 'react-icons/gi'
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope } from 'react-icons/hi2'
import { FiInstagram, FiFacebook } from 'react-icons/fi'
import { useSettings } from '../../hooks/useSettings'

export default function Footer() {
  const { settings } = useSettings()

  return (
    <footer className="relative overflow-hidden bg-cocoa-900 text-flour">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GiWheat className="h-7 w-7 text-wheat" />
            <span className="font-display text-xl font-semibold">
              Crust <span className="italic text-wheat">&</span> Crumb
            </span>
          </div>
          <p className="text-sm text-flour/60 leading-relaxed">
            Fresh-baked breads, cakes, and pastries — made daily, sold with love.
          </p>
          <div className="flex gap-4 mt-5 text-flour/60">
            <FiInstagram className="h-5 w-5 hover:text-wheat cursor-pointer transition-colors" />
            <FiFacebook className="h-5 w-5 hover:text-wheat cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="section-eyebrow mb-4">Explore</h4>
          <ul className="space-y-3 text-sm text-flour/70">
            <li><a href="#catalog" className="hover:text-wheat transition-colors">Menu</a></li>
            <li><a href="#about" className="hover:text-wheat transition-colors">About Us</a></li>
            <li><a href="#location" className="hover:text-wheat transition-colors">Visit the Bakery</a></li>
            <li><a href="#contact" className="hover:text-wheat transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <h4 className="section-eyebrow mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-flour/70">
            <li className="flex items-start gap-3">
              <HiOutlineMapPin className="h-5 w-5 shrink-0 text-wheat mt-0.5" />
              {settings.address}
            </li>
            <li className="flex items-center gap-3">
              <HiOutlinePhone className="h-5 w-5 shrink-0 text-wheat" />
              {settings.phone}
            </li>
            <li className="flex items-center gap-3">
              <HiOutlineEnvelope className="h-5 w-5 shrink-0 text-wheat" />
              {settings.email}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-flour/10 py-6 text-center text-xs text-flour/40">
        © {new Date().getFullYear()} {settings.shop_name}. All rights reserved.
      </div>
    </footer>
  )
}
