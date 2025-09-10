import { Leaf, Package, Truck, ShieldCheck } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Premium Cannabis",
      description:
        "Top-shelf flower, edibles, and concentrates curated for both recreational and medical use.",
      icon: <Leaf className="w-10 h-10 text-green-500" />,
    },
    {
      id: 2,
      title: "Discreet Packaging",
      description:
        "Your privacy is our priority. All orders are sealed and delivered in smell-proof, discreet packaging.",
      icon: <Package className="w-10 h-10 text-green-500" />,
    },
    {
      id: 3,
      title: "Fast Delivery",
      description:
        "Same-day delivery available in select areas. Nationwide shipping with trusted couriers.",
      icon: <Truck className="w-10 h-10 text-green-500" />,
    },
    {
      id: 4,
      title: "Safe & Tested",
      description:
        "All our products are lab-tested to ensure purity, potency, and compliance with safety standards.",
      icon: <ShieldCheck className="w-10 h-10 text-green-500" />,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-neutral-900 to-neutral-950 text-neutral-100">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12">
          Our <span className="text-green-500">Services</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-neutral-800 p-6 rounded-2xl shadow-lg hover:shadow-green-600/20 transition transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2 text-center">
                {service.title}
              </h3>
              <p className="text-sm text-neutral-300 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
