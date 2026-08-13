import type { ProductDto } from "@/modules/products/dtos/product.dto";

const COMPONENT_IMAGE = "/images/placeholder-component.svg";
const PERIPHERAL_IMAGE = "/images/placeholder-peripheral.svg";

export const localProducts: ProductDto[] = [
  {
    id: 1001,
    title: "NVIDIA GeForce RTX 4070 Graphics Card 12GB GDDR6X",
    price: 599.99,
    description:
      "High-performance graphics card with 12GB GDDR6X memory, ray tracing support and DLSS 3 for smooth 1440p and 4K gaming.",
    category: "electronics",
    image: COMPONENT_IMAGE,
    rating: { rate: 4.6, count: 128 },
  },
  {
    id: 1002,
    title: "AMD Ryzen 7 7800X3D Desktop Processor",
    price: 389.0,
    description:
      "8-core, 16-thread desktop processor with 3D V-Cache technology, built for high-refresh gaming and multitasking.",
    category: "electronics",
    image: COMPONENT_IMAGE,
    rating: { rate: 4.8, count: 256 },
  },
  {
    id: 1003,
    title: "Corsair Vengeance 32GB DDR5 RAM Desktop Memory Kit",
    price: 109.99,
    description:
      "32GB (2x16GB) DDR5 desktop memory kit with aluminum heat spreaders for improved thermal performance.",
    category: "electronics",
    image: COMPONENT_IMAGE,
    rating: { rate: 4.5, count: 342 },
  },
  {
    id: 1004,
    title: "ASUS ROG Strix B650-A Gaming Motherboard ATX",
    price: 259.99,
    description:
      "ATX motherboard with PCIe 5.0 support, DDR5 memory slots and reinforced connectors for enthusiast builds.",
    category: "electronics",
    image: COMPONENT_IMAGE,
    rating: { rate: 4.4, count: 97 },
  },
  {
    id: 1005,
    title: "Logitech G413 Mechanical Gaming Keyboard",
    price: 69.99,
    description:
      "Full-size mechanical keyboard with tactile switches, aluminum alloy top case and backlit keys.",
    category: "electronics",
    image: PERIPHERAL_IMAGE,
    rating: { rate: 4.3, count: 410 },
  },
  {
    id: 1006,
    title: "Razer DeathAdder V3 Wired Gaming Mouse",
    price: 49.99,
    description:
      "Ergonomic wired gaming mouse with a lightweight shell and a high-precision optical sensor.",
    category: "electronics",
    image: PERIPHERAL_IMAGE,
    rating: { rate: 4.7, count: 512 },
  },
  {
    id: 1007,
    title: "HyperX Cloud II Gaming Headset",
    price: 79.99,
    description:
      "Over-ear gaming headset with virtual 7.1 surround sound and a detachable noise-cancelling microphone.",
    category: "electronics",
    image: PERIPHERAL_IMAGE,
    rating: { rate: 4.6, count: 289 },
  },
  {
    id: 1008,
    title: "Logitech C920 HD Pro Webcam",
    price: 59.99,
    description:
      "Full HD 1080p webcam with automatic light correction and stereo audio, ideal for calls and streaming.",
    category: "electronics",
    image: PERIPHERAL_IMAGE,
    rating: { rate: 4.5, count: 623 },
  },
];
