import { NextPage } from 'next';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import OrderForm from '../../components/OrderForm';
import { motion } from 'framer-motion';

const OrderPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Pesan - MartabakGR</title>
        <meta name="description" content="Pesan martabak lezat favorit Anda" />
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Pesan Martabak</h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Pesan martabak lezat favoritmu sekarang dan nikmati kelezatannya
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <OrderForm />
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

export default OrderPage; 