export type Industry = { slug: string; name: string; description: string; image: string; alt: string };

export const industries: Industry[] = [
  { slug: "warehouse", name: "Warehouse", description: "Order picking and packing, general help, shipping and receiving support.", image: "/images/industry-warehouse.webp", alt: "Warehouse worker scanning a parcel in a distribution centre" },
  { slug: "automotive", name: "Automotive", description: "Line work, machine operation, parts handling, quality inspection.", image: "/images/industry-automotive.webp", alt: "Automotive technician in safety glasses working on vehicle brake components" },
  { slug: "manufacturing", name: "Manufacturing", description: "Production roles, machine operation, assembly and finishing work.", image: "/images/industry-manufacturing.webp", alt: "Manufacturing employee operating an industrial machine control panel" },
  { slug: "logistics", name: "Logistics & Transportation", description: "Loading and unloading, yard and dispatch assistance, delivery support.", image: "/images/industry-logistics.webp", alt: "Logistics worker standing beside a loaded delivery truck" },
  { slug: "office", name: "Office & Clerical", description: "Reception, data entry, filing, administrative and customer support.", image: "/images/industry-office.webp", alt: "Office administrator working at a computer in a modern office" },
  { slug: "sanitation", name: "Sanitation Staff", description: "Facility cleaning, sanitation crews, janitorial assistance.", image: "/images/industry-sanitation.webp", alt: "Sanitation staff with cleaning cart and supplies in a commercial facility" },
  { slug: "assembly", name: "Assembly", description: "Component assembly, line support, packing and labelling.", image: "/images/industry-assembly.webp", alt: "Assembly line workers in safety glasses assembling components" },
  { slug: "food-production", name: "Food Production & Packaging", description: "Processing line work, packing, labelling, quality checks.", image: "/images/industry-food-production.webp", alt: "Food production workers in hairnets and gloves packaging food on a line" },
];
