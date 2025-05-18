export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Budi Santoso",
    role: "Pengusaha",
    image: "/images/testimonials/budi.jpg",
    content: "Martabak telur di sini benar-benar enak! Dagingnya juicy dan bumbunya pas. Sudah jadi langganan tetap saya setiap minggu.",
    rating: 5
  },
  {
    id: "2",
    name: "Siti Rahayu",
    role: "Mahasiswa",
    image: "/images/testimonials/siti.jpg",
    content: "Martabak coklatnya super lezat! Toppingnya banyak dan coklatnya premium. Tempatnya juga nyaman untuk nongkrong bareng temen.",
    rating: 5
  },
  {
    id: "3",
    name: "Ahmad Hidayat",
    role: "Karyawan Swasta",
    image: "/images/testimonials/ahmad.jpg",
    content: "Pelayanannya ramah dan cepat. Martabak special-nya juara! Kombinasi coklat, keju, dan kacangnya bikin nagih.",
    rating: 5
  }
]; 