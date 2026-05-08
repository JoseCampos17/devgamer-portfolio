import { useState } from 'react';
import emailjs from 'emailjs-com';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';

export function QuotationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    project: '',
    budget: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      // Inicializar EmailJS
      emailjs.init('YOUR_PUBLIC_KEY'); // Reemplaza con tu clave pública

      // Enviar correo
      await emailjs.send(
        'YOUR_SERVICE_ID', // Reemplaza con tu Service ID
        'YOUR_TEMPLATE_ID', // Reemplaza con tu Template ID
        {
          to_email: 'devgamerpro@proton.me',
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          company: formData.company,
          project: formData.project,
          budget: formData.budget,
          message: formData.message,
        }
      );

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        project: '',
        budget: '',
        message: '',
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError('Error al enviar la cotización. Intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 bg-space-dark border-neon-violet/30">
      <h2 className="text-2xl font-bold mb-6 gradient-text">Solicita una Cotización</h2>

      {success && (
        <div className="mb-4 p-4 bg-green-500/20 border border-green-500 rounded text-green-400">
          ✅ Cotización enviada exitosamente. Te contactaremos pronto.
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-500/20 border border-red-500 rounded text-red-400">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="text"
            name="name"
            placeholder="Tu nombre"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-space-surface border-neon-violet/30 text-white"
          />
          <Input
            type="email"
            name="email"
            placeholder="Tu correo"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-space-surface border-neon-violet/30 text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="tel"
            name="phone"
            placeholder="Tu teléfono"
            value={formData.phone}
            onChange={handleChange}
            className="bg-space-surface border-neon-violet/30 text-white"
          />
          <Input
            type="text"
            name="company"
            placeholder="Tu empresa"
            value={formData.company}
            onChange={handleChange}
            className="bg-space-surface border-neon-violet/30 text-white"
          />
        </div>

        <Input
          type="text"
          name="project"
          placeholder="Tipo de proyecto"
          value={formData.project}
          onChange={handleChange}
          required
          className="bg-space-surface border-neon-violet/30 text-white"
        />

        <Input
          type="text"
          name="budget"
          placeholder="Presupuesto aproximado"
          value={formData.budget}
          onChange={handleChange}
          className="bg-space-surface border-neon-violet/30 text-white"
        />

        <Textarea
          name="message"
          placeholder="Cuéntanos más sobre tu proyecto..."
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="bg-space-surface border-neon-violet/30 text-white"
        />

        <Button
          type="submit"
          disabled={loading}
          className="w-full btn-gold"
        >
          {loading ? 'Enviando...' : 'Enviar Cotización'}
        </Button>
      </form>
    </Card>
  );
}
