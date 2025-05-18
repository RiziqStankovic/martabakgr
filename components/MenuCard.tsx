import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MenuItem } from '../data/menu';

const MenuCard = ({ id, title, description, price, image, category }: MenuItem) => {
  return (
    <Link href={`/order?menu=${id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
      >
        <div className="relative h-48">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">
              {category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-600 mb-4">{description}</p>
          <div className="flex justify-between items-center">
            <span className="text-primary font-bold text-xl">
              Rp {price.toLocaleString()}
            </span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-colors"
            >
              Pesan
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default MenuCard; 