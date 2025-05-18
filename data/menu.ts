export interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  ingredients: string[];
  nutritionInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export const menuItems: MenuItem[] = [
  {
    id: "martabak-telur",
    title: "Martabak Telur",
    description: "Martabak telur dengan daging sapi cincang dan bumbu rahasia",
    price: 25000,
    image: "/images/menu/martabak-telur.jpg",
    category: "Asin",
    ingredients: ["Tepung terigu", "Telur", "Daging sapi cincang", "Bawang merah", "Bawang putih"],
    nutritionInfo: {
      calories: 380,
      protein: 20,
      carbs: 45,
      fat: 15
    }
  },
  {
    id: "martabak-coklat",
    title: "Martabak Coklat",
    description: "Martabak manis dengan topping coklat premium dan keju mozarella yang meleleh",
    price: 35000,
    image: "/images/menu/martabak-coklat.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Coklat premium", "Keju mozarella", "Susu kental manis"],
    nutritionInfo: {
      calories: 450,
      protein: 12,
      carbs: 65,
      fat: 18
    }
  },
  {
    id: "martabak-keju",
    title: "Martabak Keju",
    description: "Martabak manis dengan topping keju cheddar dan susu kental manis",
    price: 40000,
    image: "/images/menu/martabak-keju.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Keju cheddar", "Susu kental manis", "Margarin"],
    nutritionInfo: {
      calories: 480,
      protein: 15,
      carbs: 60,
      fat: 20
    }
  },
  {
    id: "martabak-special",
    title: "Martabak Special",
    description: "Martabak manis dengan kombinasi coklat, keju, dan kacang",
    price: 45000,
    image: "/images/menu/martabak-special.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Coklat premium", "Keju cheddar", "Kacang tanah", "Susu kental manis"],
    nutritionInfo: {
      calories: 520,
      protein: 18,
      carbs: 70,
      fat: 22
    }
  },
  {
    id: "martabak-oreo",
    title: "Martabak Oreo",
    description: "Martabak manis dengan topping oreo dan susu kental manis",
    price: 40000,
    image: "/images/menu/martabak-oreo.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Oreo", "Susu kental manis", "Margarin"],
    nutritionInfo: {
      calories: 460,
      protein: 10,
      carbs: 68,
      fat: 19
    }
  },
  {
    id: "martabak-pisang",
    title: "Martabak Pisang",
    description: "Martabak manis dengan topping pisang dan coklat",
    price: 38000,
    image: "/images/menu/martabak-pisang.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Pisang", "Coklat", "Susu kental manis"],
    nutritionInfo: {
      calories: 420,
      protein: 8,
      carbs: 72,
      fat: 16
    }
  },
  {
    id: "martabak-daging",
    title: "Martabak Daging",
    description: "Martabak telur dengan daging sapi premium dan bumbu rahasia",
    price: 30000,
    image: "/images/menu/martabak-daging.jpg",
    category: "Asin",
    ingredients: ["Tepung terigu", "Telur", "Daging sapi premium", "Bumbu rahasia"],
    nutritionInfo: {
      calories: 400,
      protein: 22,
      carbs: 42,
      fat: 18
    }
  },
  {
    id: "martabak-ayam",
    title: "Martabak Ayam",
    description: "Martabak telur dengan daging ayam cincang dan bumbu spesial",
    price: 28000,
    image: "/images/menu/martabak-ayam.jpg",
    category: "Asin",
    ingredients: ["Tepung terigu", "Telur", "Daging ayam", "Bumbu spesial"],
    nutritionInfo: {
      calories: 380,
      protein: 18,
      carbs: 40,
      fat: 16
    }
  },
  {
    id: "martabak-nutella",
    title: "Martabak Nutella",
    description: "Martabak manis dengan topping Nutella dan keju",
    price: 45000,
    image: "/images/menu/martabak-nutella.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Nutella", "Keju", "Susu kental manis"],
    nutritionInfo: {
      calories: 480,
      protein: 12,
      carbs: 65,
      fat: 22
    }
  },
  {
    id: "martabak-tiramisu",
    title: "Martabak Tiramisu",
    description: "Martabak manis dengan rasa tiramisu dan topping coklat",
    price: 42000,
    image: "/images/menu/martabak-tiramisu.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Tiramisu", "Coklat", "Susu kental manis"],
    nutritionInfo: {
      calories: 450,
      protein: 10,
      carbs: 68,
      fat: 20
    }
  },
  {
    id: "martabak-red-velvet",
    title: "Martabak Red Velvet",
    description: "Martabak manis dengan rasa red velvet dan cream cheese",
    price: 48000,
    image: "/images/menu/martabak-red-velvet.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Red velvet", "Cream cheese", "Susu kental manis"],
    nutritionInfo: {
      calories: 490,
      protein: 11,
      carbs: 70,
      fat: 21
    }
  },
  {
    id: "martabak-matcha",
    title: "Martabak Matcha",
    description: "Martabak manis dengan rasa matcha dan topping keju",
    price: 42000,
    image: "/images/menu/martabak-matcha.jpg",
    category: "Manis",
    ingredients: ["Tepung terigu", "Matcha", "Keju", "Susu kental manis"],
    nutritionInfo: {
      calories: 440,
      protein: 10,
      carbs: 65,
      fat: 19
    }
  }
]; 