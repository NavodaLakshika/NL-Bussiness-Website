import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-blue-400">BrandLogo</h3>
            <p className="text-gray-400">
              Building amazing digital experiences with Next.js and modern web technologies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/web-dev" className="text-gray-400 hover:text-white transition-colors">Web Development</Link></li>
              <li><Link href="/mobile-app" className="text-gray-400 hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link href="/ecommerce" className="text-gray-400 hover:text-white transition-colors">E-commerce</Link></li>
              <li><Link href="/seo" className="text-gray-400 hover:text-white transition-colors">SEO Optimization</Link></li>
              <li><Link href="/consulting" className="text-gray-400 hover:text-white transition-colors">Consulting</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>123 Street Name, City</li>
              <li>info@example.com</li>
              <li>+1 234 567 8900</li>
              <li>Mon - Fri: 9:00 - 18:00</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center gap-1">
            © {currentYear} BrandLogo. All rights reserved. 
            Made with <Heart size={16} className="text-red-500" /> using Next.js
          </p>
          <div className="mt-4 text-sm">
            <Link href="/privacy" className="hover:text-white mx-4">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white mx-4">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-white mx-4">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}