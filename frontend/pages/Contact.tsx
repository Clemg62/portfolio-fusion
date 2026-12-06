import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';

// ── Remplace ces valeurs par les tiennes sur emailjs.com ──
const SERVICE_ID = 'service_llhyilg';
const TEMPLATE_ID = 'template_vhz1vj5';
const PUBLIC_KEY = 'i0cdSFFz9Pe3YimDY';
// ──────────────────────────────────────────────────────────

const PROJECT_TYPES = [
  { value: 'reels', label: 'Réels pour les réseaux sociaux' },
  { value: 'evenement-sport', label: 'Événement / sport' },
  { value: 'mariage', label: 'Mariage / événement privé' },
  { value: 'drone', label: 'Prise de vue drone' },
  { value: 'montage', label: 'Montage / motion design seul' },
  { value: 'autre-video', label: 'Autre projet vidéo' },
];

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const projectTypes = PROJECT_TYPES;
  const ringClass = 'focus:ring-brand-blue';
  const btnBg = 'bg-brand-blue hover:bg-brand-ink';
  const btnDisabled = 'bg-brand-blue/50';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          message: formData.message,
          mode: 'Vidéaste',
        },
        PUBLIC_KEY
      )
      .then(() => {
        setLoading(false);
        setStatus('success');
        setFormData({ name: '', email: '', projectType: '', message: '' });
      })
      .catch(() => {
        setLoading(false);
        setStatus('error');
      });
  };

  return (
    <div className="bg-brand-paper min-h-screen py-20 text-brand-ink">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-orange">Contact</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Parlons de votre projet</h1>
          <p className="text-xl text-gray-600">
            Devis gratuit pour votre projet vidéo ou drone, réponse sous 24 h.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Coordonnées */}
          <div className="bg-white rounded-2xl shadow-lg p-8 h-fit">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Mes Coordonnées</h3>
            <div className="space-y-6">
              <ContactItem
                icon={<Phone size={22} />}
                label="Téléphone"
                value="06 46 52 53 43"
              />
              <ContactItem
                icon={<Mail size={22} />}
                label="Email"
                value="clementgosse83@gmail.com"
              />
              <ContactItem
                icon={<MapPin size={22} />}
                label="Localisation"
                value="Basé dans le Var · déplacements partout en France"
              />
            </div>
          </div>

          {/* Formulaire */}
          <form ref={formRef} onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet</label>
                <input
                  type="text" required name="name"
                  className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 ${ringClass} outline-none transition`}
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email" required name="email"
                  className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 ${ringClass} outline-none transition`}
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Type de projet</label>
                <select
                  name="projectType" required
                  className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 ${ringClass} outline-none bg-white transition`}
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                >
                  <option value="" disabled>Sélectionnez...</option>
                  {projectTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea
                  rows={4} required name="message"
                  className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 ${ringClass} outline-none transition`}
                  placeholder="Détaillez votre projet..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit" disabled={loading}
                className={`w-full text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors ${loading ? btnDisabled + ' cursor-not-allowed' : btnBg}`}
              >
                {loading ? (
                  <><Loader2 className="animate-spin w-5 h-5" /> Envoi en cours...</>
                ) : (
                  <><Send className="w-5 h-5" /> Envoyer ma demande</>
                )}
              </button>

              {status === 'success' && (
                <p className="text-green-600 text-center text-sm font-medium">Message envoyé avec succès ! Je vous réponds sous 24h.</p>
              )}
              {status === 'error' && (
                <p className="text-red-600 text-center text-sm font-medium">Oups, une erreur est survenue. Contactez-moi directement par email.</p>
              )}
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

const ContactItem = ({
  icon, label, value,
}: {
  icon: React.ReactNode; label: string; value: string;
}) => (
  <div className="flex items-center space-x-4">
    <div className="bg-brand-blue/10 text-brand-blue p-3 rounded-full">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-semibold text-gray-900">{value}</p>
    </div>
  </div>
);
