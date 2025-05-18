import { motion } from 'framer-motion';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  image: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 'sejarah-martabak',
    title: 'Sejarah Martabak di Indonesia',
    content: 'Martabak memiliki sejarah panjang di Indonesia, dimulai dari pengaruh kuliner Timur Tengah...',
    date: '15 Maret 2024',
    image: '/images/blog-sejarah.jpg',
    category: 'Sejarah'
  },
  {
    id: 'tips-memilih-martabak',
    title: 'Tips Memilih Martabak Berkualitas',
    content: 'Bagaimana memilih martabak yang berkualitas? Berikut beberapa tips yang bisa Anda gunakan...',
    date: '10 Maret 2024',
    image: '/images/blog-tips.jpg',
    category: 'Tips'
  },
  {
    id: 'resep-martabak-telur',
    title: 'Resep Martabak Telur Rumahan',
    content: 'Ingin mencoba membuat martabak telur sendiri di rumah? Berikut resep dan cara pembuatannya...',
    date: '5 Maret 2024',
    image: '/images/blog-resep.jpg',
    category: 'Resep'
  }
];

const BlogPreview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post, index) => (
        <motion.article
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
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
            <p className="text-sm text-gray-500 mb-2">{post.date}</p>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {post.title}
            </h3>
            <p className="text-gray-600 mb-4">
              {post.content}
            </p>
            <Link href={`/blog/${post.id}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-primary font-semibold hover:text-opacity-80 transition-colors"
              >
                Baca Selengkapnya →
              </motion.button>
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default BlogPreview; 