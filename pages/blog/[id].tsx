import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';

// Data blog (dalam praktik nyata, ini akan diambil dari CMS atau database)
const blogPosts = [
  {
    id: 'sejarah-martabak',
    title: 'Sejarah Martabak di Indonesia',
    content: `
      <p>Martabak adalah salah satu makanan khas Indonesia yang memiliki sejarah panjang dan menarik. Asal usul martabak sendiri sebenarnya berasal dari Timur Tengah, tepatnya dari Yaman. Kata "martabak" berasal dari bahasa Arab "mutabbaq" yang berarti "terlipat".</p>

      <p>Martabak pertama kali diperkenalkan ke Indonesia oleh para pedagang Arab yang berdagang di Nusantara pada abad ke-19. Awalnya, martabak hanya berupa martabak telur yang berisi daging sapi atau kambing. Namun, seiring berjalannya waktu, martabak mengalami adaptasi lokal yang menghasilkan berbagai variasi.</p>

      <p>Pada tahun 1950-an, martabak manis mulai muncul di Indonesia. Martabak manis adalah hasil kreativitas para pedagang lokal yang menambahkan gula, cokelat, keju, dan berbagai topping lainnya ke dalam adonan martabak. Variasi ini kemudian menjadi sangat populer dan menjadi ciri khas martabak Indonesia.</p>

      <p>Saat ini, martabak telah menjadi salah satu makanan favorit masyarakat Indonesia. Berbagai variasi martabak terus bermunculan, mulai dari martabak telur dengan berbagai isian, martabak manis dengan berbagai topping, hingga martabak dengan rasa-rasa modern seperti matcha, tiramisu, dan lainnya.</p>

      <p>Martabak tidak hanya menjadi makanan yang lezat, tetapi juga menjadi bagian dari warisan kuliner Indonesia yang kaya dan beragam. Keberadaannya yang terus berkembang menunjukkan betapa makanan ini telah menjadi bagian penting dari budaya kuliner Indonesia.</p>
    `,
    date: '15 Maret 2024',
    image: '/images/blog-sejarah.jpg',
    category: 'Sejarah',
    author: 'Tim MartabakGR'
  },
  {
    id: 'tips-memilih-martabak',
    title: 'Tips Memilih Martabak Berkualitas',
    content: `
      <p>Memilih martabak yang berkualitas tidak hanya tentang rasanya yang enak, tetapi juga tentang kualitas bahan dan cara pembuatannya. Berikut adalah beberapa tips untuk memilih martabak yang berkualitas:</p>

      <h3>1. Perhatikan Tekstur Adonan</h3>
      <p>Martabak yang berkualitas memiliki tekstur adonan yang lembut dan tidak terlalu keras. Adonan yang baik akan menghasilkan martabak yang renyah di luar namun lembut di dalam.</p>

      <h3>2. Cek Kualitas Bahan</h3>
      <p>Untuk martabak telur, pastikan telur yang digunakan masih segar. Untuk martabak manis, perhatikan kualitas cokelat, keju, dan topping lainnya yang digunakan.</p>

      <h3>3. Perhatikan Cara Pembuatan</h3>
      <p>Martabak yang dibuat dengan teliti dan menggunakan teknik yang tepat akan menghasilkan martabak yang lebih enak. Perhatikan bagaimana penjual membuat martabak, apakah mereka memperhatikan detail dalam proses pembuatannya.</p>

      <h3>4. Cek Kebersihan</h3>
      <p>Kebersihan tempat dan peralatan yang digunakan juga menjadi indikator kualitas martabak. Pilih tempat yang menjaga kebersihan dengan baik.</p>

      <h3>5. Rasakan Aromanya</h3>
      <p>Martabak yang berkualitas memiliki aroma yang menggugah selera. Aroma yang segar dan tidak tengik menandakan bahan-bahan yang digunakan masih dalam kondisi baik.</p>

      <p>Dengan memperhatikan tips-tips di atas, Anda akan lebih mudah menemukan martabak yang berkualitas dan enak untuk dinikmati.</p>
    `,
    date: '10 Maret 2024',
    image: '/images/blog-tips.jpg',
    category: 'Tips & Trik',
    author: 'Tim MartabakGR'
  },
  {
    id: 'resep-martabak-telur',
    title: 'Resep Martabak Telur Rumahan',
    content: `
      <p>Martabak telur adalah salah satu variasi martabak yang populer di Indonesia. Berikut adalah resep martabak telur rumahan yang bisa Anda coba:</p>

      <h3>Bahan-bahan:</h3>
      <ul>
        <li>250 gram tepung terigu</li>
        <li>1 butir telur</li>
        <li>1/2 sendok teh garam</li>
        <li>200 ml air</li>
        <li>2 sendok makan minyak goreng</li>
        <li>3 butir telur untuk isian</li>
        <li>100 gram daging sapi cincang</li>
        <li>1 buah bawang bombay, iris tipis</li>
        <li>2 siung bawang putih, cincang</li>
        <li>1/2 sendok teh merica bubuk</li>
        <li>1/2 sendok teh garam</li>
        <li>Minyak goreng secukupnya</li>
      </ul>

      <h3>Cara Membuat:</h3>
      <ol>
        <li>Campur tepung terigu, telur, garam, dan air. Aduk hingga adonan licin.</li>
        <li>Diamkan adonan selama 30 menit.</li>
        <li>Panaskan minyak goreng dalam wajan.</li>
        <li>Ambil selembar adonan, letakkan di atas wajan.</li>
        <li>Pecahkan telur di atas adonan, tambahkan daging cincang, bawang bombay, bawang putih, merica, dan garam.</li>
        <li>Lipat adonan menjadi bentuk persegi.</li>
        <li>Goreng hingga matang dan berwarna kecokelatan.</li>
        <li>Angkat dan tiriskan.</li>
        <li>Martabak telur siap disajikan dengan saus sambal atau saus tomat.</li>
      </ol>

      <p>Tips: Untuk hasil yang lebih baik, gunakan wajan anti lengket dan pastikan minyak goreng cukup panas sebelum menggoreng martabak.</p>
    `,
    date: '5 Maret 2024',
    image: '/images/blog-resep.jpg',
    category: 'Resep',
    author: 'Tim MartabakGR'
  }
];

const BlogDetail: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const post = blogPosts.find(post => post.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog Tidak Ditemukan</h1>
            <p className="text-gray-600 mb-8">Maaf, blog yang Anda cari tidak ditemukan.</p>
            <Link href="/blog">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-colors"
              >
                Kembali ke Daftar Blog
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>{post.title} - MartabakGR</title>
        <meta name="description" content={post.content.replace(/<[^>]*>/g, '').substring(0, 160)} />
      </Head>

      <Navbar />

      <main>
        {/* Hero Section */}
        <div className="relative h-96">
          <div className="absolute inset-0">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {post.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
                <div className="flex items-center text-sm">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>Oleh {post.author}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Related Articles Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Artikel Terkait
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts
                .filter(relatedPost => relatedPost.id !== post.id)
                .map((relatedPost) => (
                  <motion.div
                    key={relatedPost.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden"
                  >
                    <Link href={`/blog/${relatedPost.id}`}>
                      <div className="relative h-48">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                            {relatedPost.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <span>{relatedPost.date}</span>
                          <span className="mx-2">•</span>
                          <span>{relatedPost.author}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {relatedPost.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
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

export default BlogDetail; 