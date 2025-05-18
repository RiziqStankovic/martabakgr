import { NextPage } from 'next';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import MenuCard from '../../components/MenuCard';
import { menuItems } from '../../data/menu';
import { useState } from 'react';
import { motion } from 'framer-motion';

const MenuPage: NextPage = () => {
  const [category, setCategory] = useState('all');

  const filteredMenu = category === 'all'
    ? menuItems
    : menuItems.filter(item => item.category.toLowerCase() === category.toLowerCase());

  return (
    <>
      <Head>
        <title>Menu - MartabakGR</title>
        <meta name="description" content="Lihat semua menu martabak lezat kami" />
      </Head>

      <Navbar />

      <main>
        {/* Hero Section */}
        <div className="relative bg-primary text-white py-24">
          <div className="absolute inset-0">
            <img
              src="/images/background/martabak.jpg"
              alt="Martabak Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Menu MartabakGR</h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Temukan berbagai varian martabak lezat dengan bahan berkualitas
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Category Filter */}
          <div className="flex justify-center space-x-4 mb-12">
            <button
              onClick={() => setCategory('all')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                category === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setCategory('manis')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                category === 'manis'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Manis
            </button>
            <button
              onClick={() => setCategory('asin')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                category === 'asin'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Asin
            </button>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MartabakGR</h3>
              <p className="text-gray-400">
                Menyajikan martabak lezat dengan bahan berkualitas untuk kepuasan pelanggan
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <p className="text-gray-400">
                Jl. Contoh No. 123<br />
                Jakarta, Indonesia<br />
                Telp: (021) 1234-5678<br />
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
      </footer>
    </>
  );
};

export default MenuPage; 