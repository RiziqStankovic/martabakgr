import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';

// Data blog (dalam praktik nyata, ini akan diambil dari CMS atau database)
const blogPosts = [
  {
    id: 'sejarah-martabak',
    title: 'Sejarah Martabak di Indonesia',
    excerpt: 'Pelajari sejarah panjang martabak di Indonesia, dari asal usulnya di Timur Tengah hingga menjadi makanan favorit masyarakat Indonesia.',
    date: '15 Maret 2024',
    image: '/images/blog-sejarah.jpg',
    category: 'Sejarah',
    author: 'Tim MartabakGR'
  },
  {
    id: 'tips-memilih-martabak',
    title: 'Tips Memilih Martabak Berkualitas',
    excerpt: 'Temukan tips-tips praktis untuk memilih martabak yang berkualitas, dari tekstur adonan hingga kebersihan tempat.',
    date: '10 Maret 2024',
    image: '/images/blog-tips.jpg',
    category: 'Tips & Trik',
    author: 'Tim MartabakGR'
  },
  {
    id: 'resep-martabak-telur',
    title: 'Resep Martabak Telur Rumahan',
    excerpt: 'Coba buat martabak telur sendiri di rumah dengan resep lengkap dan tips-tips praktis untuk hasil yang sempurna.',
    date: '5 Maret 2024',
    image: '/images/blog-resep.jpg',
    category: 'Resep',
    author: 'Tim MartabakGR'
  }
];

const BlogPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Blog - MartabakGR</title>
        <meta name="description" content="Artikel dan tips seputar martabak, dari sejarah hingga resep" />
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog MartabakGR</h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Temukan berbagai artikel menarik seputar martabak, dari sejarah hingga tips dan resep
              </p>
            </motion.div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <Link href={`/blog/${post.id}`}>
                  <div className="relative h-48">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>{post.author}</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4">
                      {post.excerpt}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-primary font-medium hover:text-opacity-80 transition-colors"
                    >
                      Baca Selengkapnya →
                    </motion.button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MartabakGR</h3>
              <p className="text-gray-400">
                Menyajikan martabak berkualitas dengan cita rasa autentik dan pelayanan terbaik.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Jl. Contoh No. 123, Jakarta</li>
                <li>Telp: (021) 1234-5678</li>
                <li>Email: info@martabakgr.com</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Jam Operasional</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Senin - Minggu</li>
                <li>10:00 - 22:00 WIB</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} MartabakGR. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPage; 