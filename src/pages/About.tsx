import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import clinicInterior from "@/assets/clinic-interior.jpg";
import doctorsTeam from "@/assets/doctors-team.jpg";

const About = () => {
  const doctors = [
    {
      name: "Dr. Sarah Mitchell",
      specialty: "Cardiologist",
      experience: "15 Years",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
    },
    {
      name: "Dr. James Rodriguez",
      specialty: "General Physician",
      experience: "12 Years",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
    },
    {
      name: "Dr. Emily Chen",
      specialty: "Pediatrician",
      experience: "10 Years",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
    },
    {
      name: "Dr. Michael Brown",
      specialty: "Orthopedic Surgeon",
      experience: "18 Years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide accessible, high-quality healthcare services that improve the well-being of our community through compassionate care and medical excellence.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "To be the most trusted healthcare provider, recognized for innovation, patient-centered care, and positive health outcomes.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to the highest standards of medical practice, continuous improvement, and evidence-based treatments.",
    },
    {
      icon: Users,
      title: "Patient First",
      description: "Every decision we make is guided by what's best for our patients, ensuring personalized and compassionate care.",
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
              About <span className="text-primary">CarePlus</span> Clinic
            </h1>
            <p className="text-xl text-muted-foreground">
              25 years of excellence in healthcare, serving over 50,000 patients with compassion and expertise
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clinic Image Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-lg max-w-5xl mx-auto"
          >
            <img 
              src={clinicInterior} 
              alt="Modern clinic interior"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card border-0 h-full hover:shadow-glow transition-all">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Meet Our Expert Doctors
            </h2>
            <p className="text-xl text-muted-foreground">
              Highly qualified medical professionals dedicated to your health
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="glass-card border-0 overflow-hidden hover:shadow-glow transition-all">
                  <div className="relative overflow-hidden aspect-square">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <p className="text-white font-medium">{doctor.experience} Experience</p>
                    </div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-heading font-semibold mb-2">{doctor.name}</h3>
                    <p className="text-primary font-medium">{doctor.specialty}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Awards & Certifications
            </h2>
            <p className="text-xl text-muted-foreground">
              Recognized for excellence in healthcare
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "Best Hospital Award", year: "2023" },
              { title: "Patient Safety Excellence", year: "2022" },
              { title: "Healthcare Innovation", year: "2021" },
            ].map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{award.title}</h3>
                <p className="text-muted-foreground">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
