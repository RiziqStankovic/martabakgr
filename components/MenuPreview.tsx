import { motion } from 'framer-motion';
import Link from 'next/link';

interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'martabak-telur',
    title: 'Martabak Telur',
    description: 'Martabak telur dengan isian daging sapi cincang, telur, dan bumbu rahasia',
    price: 25000,
    image: '/images/menu/martabak-telur.jpg',
    category: 'Martabak Telur'
  },
  {
    id: 'martabak-manis-cokelat',
    title: 'Martabak Manis Cokelat',
    description: 'Martabak manis dengan topping cokelat dan keju yang melimpah',
    price: 35000,
    image: '/images/menu/martabak-coklat.jpg',
    category: 'Martabak Manis'
  },
  {
    id: 'martabak-manis-keju',
    title: 'Martabak Manis Keju',
    description: 'Martabak manis dengan topping keju yang melimpah',
    price: 40000,
    image: '/images/menu/martabak-keju.jpg',
    category: 'Martabak Manis'
  }
];

const MenuPreview = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <div className="relative h-48">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold">Rp {item.price.toLocaleString()}</span>
                <Link href={`/menu#${item.id}`}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors"
                  >
                    Lihat Detail
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center mt-12"
      >
        <Link href="/menu">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-colors"
          >
            Lihat Semua Menu
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
};

export default MenuPreview; 