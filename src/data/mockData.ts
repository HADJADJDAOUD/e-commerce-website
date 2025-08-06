export interface Product {
  id: number;
  name: string;
  price: number;
  images: string[];
  category: string;
  description: string;
  rating: number;
  reviews: number;
  features: string[];
}

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Pro Headphones",
    price: 899,
    images: [
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Audio",
    description: "Experience next-generation audio with our Pro Headphones. Featuring advanced noise cancellation, premium drivers, and wireless connectivity for the ultimate listening experience.",
    rating: 4.8,
    reviews: 127,
    features: [
      "Active Noise Cancellation",
      "40-hour battery life",
      "Wireless Bluetooth 5.0",
      "Premium leather padding",
      "Hi-Fi audio drivers"
    ]
  },
  {
    id: 2,
    name: "Neural VR Headset",
    price: 1299,
    images: [
      "https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/8728381/pexels-photo-8728381.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "VR",
    description: "Step into the future with our Neural VR Headset. Ultra-high resolution displays, precise tracking, and ergonomic design for immersive virtual experiences.",
    rating: 4.9,
    reviews: 89,
    features: [
      "4K per eye resolution",
      "120Hz refresh rate",
      "Inside-out tracking",
      "Ergonomic design",
      "Wireless connectivity"
    ]
  },
  {
    id: 3,
    name: "Fusion Smart Watch",
    price: 699,
    images: [
      "https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/393048/pexels-photo-393048.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Wearable",
    description: "The perfect blend of style and technology. Track your health, stay connected, and express your personal style with our premium smart watch.",
    rating: 4.7,
    reviews: 203,
    features: [
      "Health monitoring",
      "GPS tracking",
      "Water resistant",
      "7-day battery life",
      "Customizable faces"
    ]
  },
  {
    id: 4,
    name: "Holographic Keyboard",
    price: 449,
    images: [
      "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Input",
    description: "Revolutionary holographic projection keyboard that transforms any surface into a typing interface. Perfect for mobile professionals.",
    rating: 4.6,
    reviews: 156,
    features: [
      "Holographic projection",
      "Bluetooth connectivity",
      "Gesture recognition",
      "Compact design",
      "Multi-language support"
    ]
  },
  {
    id: 5,
    name: " Laptop Pro",
    price: 2499,
    images: [
      "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Computing",
    description: "Ultimate performance laptop with  processing capabilities. Built for creators, developers, and power users who demand the best.",
    rating: 4.9,
    reviews: 78,
    features: [
      " processor",
      "32GB RAM",
      "1TB SSD storage",
      "4K OLED display",
      "All-day battery life"
    ]
  },
  {
    id: 6,
    name: "Infinity Drone",
    price: 1199,
    images: [
      "https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Drone",
    description: "Professional-grade drone with advanced AI navigation, 8K camera, and intelligent flight modes for stunning aerial photography.",
    rating: 4.8,
    reviews: 92,
    features: [
      "8K camera recording",
      "AI-powered navigation",
      "45-minute flight time",
      "Obstacle avoidance",
      "Professional editing software"
    ]
  }
];