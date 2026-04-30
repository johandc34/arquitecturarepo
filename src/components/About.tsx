import { motion } from 'framer-motion';

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="about"
      className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Sobre mí
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Image */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl overflow-hidden border border-blue-500/30">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -z-10 inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-2xl opacity-20"></div>
          </motion.div>

          {/* Text Content */}
          <motion.div variants={containerVariants}>
            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-lg leading-relaxed mb-6"
            >
              Soy un Ingeniero de Sistemas con experiencia en desarrollo web, arquitectura de software y soluciones tecnológicas empresariales.
              Especializado en React, Node.js, bases de datos y arquitectura de microservicios.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-lg leading-relaxed mb-6"
            >
              Me especializo en diseñar e implementar soluciones escalables que resuelven problemas complejos. Siempre en búsqueda de optimizar procesos, mejorar la calidad del código y contribuir al éxito de los proyectos.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-lg leading-relaxed mb-8"
            >
              Fuera del desarrollo, me interesa la ciberseguridad, infraestructura en la nube y las últimas tendencias tecnológicas en el ecosistema de software.
            </motion.p>

            {/* Education Section */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-400/30 rounded-lg p-6 mb-8"
            >
              <h3 className="text-xl font-bold text-white mb-2">📚 Educación</h3>
              <p className="text-blue-400 font-semibold mb-1">Ingeniero de Sistemas</p>
              <p className="text-slate-300">Universidad Central de Colombia • 2018 - 2023</p>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4"
            >
              {[
                { number: '50+', label: 'Proyectos' },
                { number: '30+', label: 'Clientes' },
                { number: '5+', label: 'Años' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl font-bold text-primary mb-1">{stat.number}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
