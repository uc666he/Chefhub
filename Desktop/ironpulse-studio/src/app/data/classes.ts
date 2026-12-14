export interface FitnessClass {
  id: string;
  title: string;
  category: "Strength" | "Cardio" | "Mobility";
  coach: string;
  timeSlot: string;
  spotsLeft: number;
  priceNaira: number;
  description: string;
  imageUrl: string;
}

export const FITNESS_CLASSES: FitnessClass[] = [
  {
    id: "str-01",
    title: "Full-Body Barbell & Core",
    category: "Strength",
    coach: "Tunde Adeyemi",
    timeSlot: "06:30 AM",
    spotsLeft: 6,
    priceNaira: 5000,
    description: "Compound lifts, controlled tempo work, and core stability for all levels.",
    imageUrl: "/images/Ir3.jpg",
  },
  {
    id: "crd-01",
    title: "HIIT Conditioning & Sprint",
    category: "Cardio",
    coach: "Amaka Okafor",
    timeSlot: "08:00 AM",
    spotsLeft: 4,
    priceNaira: 4500,
    description: "High-energy interval circuits built to boost stamina and work capacity.",
    imageUrl: "/images/Ir1.jpg",
  },
  {
    id: "mob-01",
    title: "Athletic Mobility & Recovery",
    category: "Mobility",
    coach: "Zainab Musa",
    timeSlot: "05:30 PM",
    spotsLeft: 8,
    priceNaira: 4000,
    description: "Guided hip, shoulder, and thoracic mobility plus active decompression.",
    imageUrl: "/images/Ir2.jpg",
  },
  {
    id: "str-02",
    title: "Metabolic Kettlebell Circuit",
    category: "Strength",
    coach: "Tunde Adeyemi",
    timeSlot: "07:00 PM",
    spotsLeft: 5,
    priceNaira: 5000,
    description: "Fast-paced kettlebell swings, presses, and carries to build strength and endurance.",
    imageUrl: "/images/Ir5.jpg",
  },
];