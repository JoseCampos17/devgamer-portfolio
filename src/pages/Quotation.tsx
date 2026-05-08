import { QuotationForm } from '../components/QuotationForm';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function QuotationPage() {
  return (
    <div className="min-h-screen bg-space-dark">
      <Navbar />
      
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Solicita tu Cotización
            </h1>
            <p className="text-gray-400 text-lg">
              Cuéntanos sobre tu proyecto y te enviaremos una propuesta personalizada
            </p>
          </div>

          <QuotationForm />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="neon-card p-6">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-neon-cyan mb-2">Respuesta Rápida</h3>
              <p className="text-gray-400">
                Te responderemos en máximo 24 horas con una propuesta detallada
              </p>
            </div>

            <div className="neon-card p-6">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-neon-gold mb-2">Personalizado</h3>
              <p className="text-gray-400">
                Cada proyecto es único, por eso hacemos cotizaciones a medida
              </p>
            </div>

            <div className="neon-card p-6">
              <div className="text-3xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-neon-violet mb-2">Profesional</h3>
              <p className="text-gray-400">
                Años de experiencia en desarrollo web y diseño digital
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
