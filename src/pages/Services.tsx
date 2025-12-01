import { motion } from "framer-motion";
import { Heart, Stethoscope, Brain, Bone, Eye, Baby, Users, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Services = () => {
  const services = [
    {
      icon: Stethoscope,
      title: "General Checkup",
      description: "Comprehensive health assessments and preventive care for all ages.",
      features: ["Annual Physical Exams", "Health Screenings", "Vaccination Services", "Chronic Disease Management"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Cardiology",
      description: "Expert heart care with advanced diagnostic and treatment options.",
      features: ["ECG & Echocardiography", "Cardiac Stress Testing", "Heart Disease Prevention", "Hypertension Management"],
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Brain,
      title: "Neurology",
      description: "Specialized care for neurological conditions and disorders.",
      features: ["Headache & Migraine Treatment", "Stroke Prevention", "Epilepsy Management", "Memory Disorders"],
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Advanced treatment for bones, joints, and musculoskeletal issues.",
      features: ["Joint Replacement", "Sports Medicine", "Fracture Care", "Arthritis Treatment"],
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: Eye,
      title: "Ophthalmology",
      description: "Complete eye care services from routine exams to surgery.",
      features: ["Eye Examinations", "Cataract Surgery", "Glaucoma Treatment", "Vision Correction"],
      color: "from-teal-500 to-emerald-500",
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Specialized healthcare for infants, children, and adolescents.",
      features: ["Well-Child Visits", "Immunizations", "Growth Monitoring", "Developmental Assessments"],
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Users,
      title: "Physiotherapy",
      description: "Rehabilitation and recovery services for optimal physical health.",
      features: ["Post-Surgery Rehab", "Sports Injuries", "Pain Management", "Mobility Training"],
      color: "from-green-500 to-lime-500",
    },
    {
      icon: Activity,
      title: "ENT Services",
      description: "Expert care for ear, nose, and throat conditions.",
      features: ["Hearing Tests", "Sinus Treatment", "Throat Disorders", "Allergy Management"],
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Our Medical <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive healthcare solutions with state-of-the-art facilities and expert medical professionals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card border-0 h-full hover:shadow-glow transition-all group">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/appointment">
                      <Button className="w-full btn-gradient">
                        Book Consultation
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 text-center bg-gradient-primary max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              24/7 Emergency Services
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Round-the-clock emergency care with experienced medical staff and advanced equipment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8">
                Emergency: (555) 911-9999
              </Button>
              <Link to="/appointment">
                <Button size="lg" variant="outline" className="px-8 bg-white/10 text-white border-white hover:bg-white hover:text-primary">
                  Schedule Appointment
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
