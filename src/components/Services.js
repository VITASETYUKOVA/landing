import ServiceCard from "./ServiceCard";
import { motion } from "framer-motion";
import service1 from "../assets/images/service1.png";
import service2 from "../assets/images/service2.png";
import service3 from "../assets/images/service3.png";
import service4 from "../assets/images/service4.png";

const services = [
  { title: "Emergency Repairs", icon: service1 },
  { title: "Drain Cleaning", icon: service2 },
  { title: "Water Heaters", icon: service3 },
  { title: "Leak Detection & More", icon: service4 },
];

export default function Services() {
  return (
    <section className="services-wrapper">
  <div className="services">
      {services.map((service, index) => (
        <motion.div
          key={index} className="service-motion"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <ServiceCard {...service} 
           showDivider={index !== services.length - 1}
        />
        </motion.div>
      ))}
       </div>
    </section>

  ); 
}