import { motion } from 'framer-motion';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    role: 'Pelanggan Setia',
    content: 'Martabak di sini selalu enak dan konsisten. Pelayanannya juga ramah dan cepat.',
    image: '/images/testimonials/budi.jpg',
    rating: 5
  },
  {
    id: '2',
    name: 'Siti Aminah',
    role: 'Food Blogger',
    content: 'Salah satu martabak terbaik yang pernah saya coba. Toppingnya melimpah dan rasanya autentik.',
    image: '/images/testimonials/siti.jpg',
    rating: 5
  },
  {
    id: '3',
    name: 'Ahmad Rizki',
    role: 'Pengusaha',
    content: 'Sering pesan untuk acara kantor. Selalu puas dengan kualitas dan pelayanannya.',
    image: '/images/testimonials/ahmad.jpg',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center mb-4">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="ml-4">
              <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
            </div>
          </div>
          <div className="flex mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <svg
                key={i}
                className="w-5 h-5 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-gray-600">{testimonial.content}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default Testimonials; 