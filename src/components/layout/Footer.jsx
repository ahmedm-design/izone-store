import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Smartphone, MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react';
import { categories } from '../../data/products.js';
import IZoneLogo from '../ui/IZoneLogo.jsx';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [email, setEmail] = useState('');

  const quickLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.products'), path: '/products' },
    { label: t('nav.offers'), path: '/products?view=offers' },
    { label: t('nav.brands'), path: '/products?view=brands' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.contact'), path: '/contact' },
  ];

  const cats = [
    t('categories.smartphones'),
    t('categories.accessories'),
    t('categories.smartwatches'),
    t('categories.chargers'),
    t('categories.earbuds'),
    t('categories.gaming'),
  ];

  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-gray-800">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <IZoneLogo height={42} />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">{t('footer.tagline')}</p>
            <p className="text-sm font-semibold text-white mb-2">{t('footer.follow')}</p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Facebook, href: 'https://facebook.com', color: 'hover:text-blue-500' },
                { Icon: Instagram, href: 'https://instagram.com', color: 'hover:text-pink-500' },
                { Icon: Twitter, href: 'https://twitter.com', color: 'hover:text-sky-400' },
                { Icon: Youtube, href: 'https://youtube.com', color: 'hover:text-red-500' },
              ].map(({ Icon, href, color }) => (
                <a
                  key={href + color}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors ${color}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('footer.quick_links')}</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-500" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('footer.categories')}</h4>
            <ul className="space-y-2.5">
              {categories.map(c => (
                <li key={c.id}>
                  <Link
                    to={`/products?category=${c.id}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-500" />
                    {isAr ? c.nameAr : c.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                {t('footer.address')}
              </li>
              <li>
                <a href={`tel:${t('footer.phone')}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                  {t('footer.phone')}
                </a>
              </li>
              <li>
                <a href={`mailto:${t('footer.email')}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                  {t('footer.email')}
                </a>
              </li>
              <li>
                <a href="https://wa.me/201023456789" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-green-400 hover:text-green-300 transition-colors">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  {t('footer.whatsapp')}
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <h4 className="font-bold text-white mb-2">{t('footer.newsletter')}</h4>
            <p className="text-xs text-gray-500 mb-3">{t('footer.newsletter_sub')}</p>
            <form
              onSubmit={(e) => { e.preventDefault(); setEmail(''); }}
              className="flex gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={t('footer.email_placeholder')}
                className="flex-1 px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all"
              />
              <button
                type="submit"
                className="px-3 py-2.5 bg-brand-600 hover:bg-brand-700 rounded-xl transition-colors"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="my-10 rounded-2xl overflow-hidden bg-gray-800 h-40 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-brand-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">El-Galaa Street, Tanta, Gharbia, Egypt</p>
            <a
              href="https://maps.google.com/?q=Tanta,Gharbia,Egypt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-400 hover:text-brand-300 mt-1 inline-block"
            >
              View on Google Maps →
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} iZone Mobile Phone Shop. {t('footer.rights')}.</p>
          <p>Made with ❤️ in Egypt 🇪🇬</p>
        </div>
      </div>
    </footer>
  );
}
