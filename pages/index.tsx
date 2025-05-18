import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MenuPreview from '../components/MenuPreview';
import Testimonials from '../components/Testimonials';
import BlogPreview from '../components/BlogPreview';
import Contact from '../components/Contact';

const Home: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>MartabakGR - Martabak Gudang Rasa Kang Mufti</title>
        <meta name="description" content="Martabak lezat dengan bahan berkualitas dari Kotawaringin Barat" />
      </Head>

      <Navbar />

      <main>
        {/* Hero Section dengan animasi parallax */}
        <div className="relative h-screen overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image
              src="/images/background/martabak.jpg"
              alt="Martabak Background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-50" />
          </motion.div>
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    rotate: [0, -2, 2, -2, 0]
                  }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.4,
                    rotate: {
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }}
                  className="mb-6"
                >
                  <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
                    Martabak - Gudang Rasa Kang Mufti
                  </h2>
                  <motion.p 
                    className="text-lg text-white/90"
                    animate={{ 
                      y: [0, -5, 0],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    Kotawaringin Barat
                  </motion.p>
                </motion.div>
                <motion.h1 
                  className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Martabak Lezat & Berkualitas
                </motion.h1>
                <motion.p 
                  className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  Nikmati kelezatan martabak dengan bahan berkualitas dan pelayanan terbaik
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <Link href="/menu">
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full sm:w-auto bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-colors"
                    >
                      Lihat Menu
                    </motion.button>
                  </Link>
                  <Link href="/order">
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full sm:w-auto bg-white text-primary px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
                    >
                      Pesan Sekarang
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ 
                y: [0, 10, 0],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="text-white text-center"
            >
              <span className="block mb-2">Scroll ke bawah</span>
              <motion.svg
                className="w-6 h-6 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ 
                  y: [0, 5, 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </motion.svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Menu Preview Section dengan animasi scroll */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Menu Favorit
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Pilihan menu martabak terbaik dengan cita rasa autentik
              </p>
            </motion.div>
            <MenuPreview />
          </div>
        </motion.section>

        {/* Testimonials Section dengan animasi stagger */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-gray-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Apa Kata Mereka
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Testimoni dari pelanggan setia MartabakGR
              </p>
            </motion.div>
            <Testimonials />
          </div>
        </motion.section>

        {/* Blog Preview Section dengan animasi hover */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Artikel Terbaru
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Tips, resep, dan informasi menarik seputar martabak
              </p>
            </motion.div>
            <BlogPreview />
          </div>
        </motion.section>

        {/* Location Section dengan animasi peta */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Lokasi Kami
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Kunjungi outlet kami atau pesan untuk pengiriman ke area Anda
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Peta Lokasi */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative h-[400px] rounded-xl overflow-hidden shadow-lg"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.666667!2d106.666667!3d-6.166667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTAnMDAuMCJTIDEwNsKwNDAnMDAuMCJF!5e0!3m2!1sid!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                />
              </motion.div>

              {/* Informasi Lokasi dan Area */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-8"
              >
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Outlet Utama</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <svg className="w-6 h-6 text-primary mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div className="ml-4">
                        <p className="font-medium text-gray-900">MartabakGR MVP</p>
                        <p className="text-gray-600">Depan Pasar Indrakencana, Pangkalanbun, Kotawaringin Barat</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-6 h-6 text-primary mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div className="ml-4">
                        <p className="font-medium text-gray-900">Jam Operasional</p>
                        <p className="text-gray-600">Setiap hari: 10:00 - 22:00 WIB</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Area Layanan</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="font-medium text-gray-900">Pangkalanbun</p>
                      <ul className="text-gray-600 space-y-1">
                        <li>• Indrakencana</li>
                        <li>• Kotawaringin</li>
                        <li>• Pangkalan Lada</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="font-medium text-gray-900">Sekitar Pangkalanbun</p>
                      <ul className="text-gray-600 space-y-1">
                        <li>• Kumai</li>
                        <li>• Arut Selatan</li>
                        <li>• Arut Utara</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-gray-500">
                      * Pengiriman gratis untuk area dalam radius 5km dari outlet
                    </p>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-primary text-white p-6 rounded-xl"
                >
                  <h3 className="text-xl font-bold mb-2">Pesan Segera</h3>
                  <p className="mb-4">Nikmati martabak lezat kami dengan layanan pengiriman cepat ke lokasi Anda</p>
                  <Link href="/order">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-primary px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-colors"
                    >
                      Pesan Sekarang
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Contact Section dengan animasi form */}
        {/* <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-gray-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Hubungi Kami
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Ada pertanyaan? Silakan hubungi kami
              </p>
            </motion.div>
            <Contact />
          </div>
        </motion.section> */}
      </main>

      {/* Footer dengan animasi fade */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900 text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MartabakGR</h3>
              <p className="text-gray-400">
                Martabak Gudang Rasa Kang Mufti - Menyajikan martabak lezat dengan bahan berkualitas dari Kotawaringin Barat
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <p className="text-gray-400">
                Depan Pasar Indrakencana<br />
                Pangkalanbun, Kotawaringin Barat<br />
                Telp: (0532) 1234-5678<br />
                Email: info@martabakgr.com
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Jam Buka</h3>
              <p className="text-gray-400">
                Senin - Minggu<br />
                10:00 - 22:00 WIB
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} MartabakGR. All rights reserved.</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Home; 