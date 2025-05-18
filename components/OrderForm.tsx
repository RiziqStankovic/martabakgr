import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { menuItems } from '../data/menu';

const OrderForm = () => {
  const router = useRouter();
  const { menu: menuId } = router.query;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    menu: '',
    quantity: '1',
    notes: ''
  });

  useEffect(() => {
    if (menuId) {
      const selectedMenu = menuItems.find(item => item.id === menuId);
      if (selectedMenu) {
        setFormData(prev => ({
          ...prev,
          menu: selectedMenu.title
        }));
      }
    }
  }, [menuId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format pesan untuk WhatsApp
    const message = `
*Pesanan Baru MartabakGR*
Nama: ${formData.name}
Email: ${formData.email}
No. Telepon: ${formData.phone}
Alamat: ${formData.address}
Menu: ${formData.menu}
Jumlah: ${formData.quantity}
Catatan: ${formData.notes}
    `.trim();

    // Nomor WhatsApp tujuan (ganti dengan nomor yang sesuai)
    const whatsappNumber = '6281234567890';
    
    // Buat URL WhatsApp dengan pesan yang sudah diformat
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Buka WhatsApp di tab baru
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Pesan Martabak</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Nama Lengkap
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Nomor Telepon
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
            Alamat Pengiriman
          </label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="menu" className="block text-sm font-medium text-gray-700 mb-1">
            Pilih Menu
          </label>
          <select
            id="menu"
            name="menu"
            value={formData.menu}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="">Pilih Menu</option>
            {menuItems.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title} - Rp {item.price.toLocaleString()}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Jumlah
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
            Catatan Tambahan
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            placeholder="Contoh: Extra pedas, tanpa bawang, dll"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
        >
          Pesan via WhatsApp
        </motion.button>
      </form>
    </motion.div>
  );
};

export default OrderForm; 