import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, Loader2, Code, Film } from 'lucide-react';
import { useMode } from '../context/ModeContext';

// ── Remplace ces valeurs par les tiennes sur emailjs.com ──
const SERVICE_ID = 'service_llhyilg';
const TEMPLATE_ID = 'template_vhz1vj5';
const PUBLIC_KEY = 'i0cdSFFz9Pe3YimDY';
// ──────────────────────────────────────────────────────────

const PROJECT_TYPES_IT = [
  { value: 'stage', label: 'Stage / Alternance' },
  { value: 'freelance-dev', label: 'Projet de développement freelance' },
  { value: 'collaboration', label: 'Collaboration étudiante' },
  { value: 'autre-it', label: 'Autre (IT)' },
];

const PROJECT_TYPES_CREATIVE = [
  { value: 'mariage', label: 'Mariage / Événement Privé' },
  { value: 'corporate', label: "Film d'entreprise / Corporate" },
  { value: 'drone', label: 'Prise de vue Drone' },
  { value: 'montage', label: 'Montage Vidéo seul' },
  { value: 'autre-video', label: 'Autre (Vidéo)' },
];

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const { mode, isIT } = useMode();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const projectTypes = isIT ? PROJECT_TYPES_IT : PROJECT_TYPES_CREATIVE;
  const accentColor = isIT ? 'indigo' : 'purple';
  const ringClass = `focus:ring-${accentColor}-500`;
  const btnBg = isIT ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-purple-600 hover:bg-purple-700';
  const btnDisabled = isIT ? 'bg-indigo-400' : 'bg-purple-400';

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
          mode: isIT ? 'Développeur IT' : 'Créateur Visuel',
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
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* En-tête + badge mode */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border text-sm font-semibold"
            style={{
              backgroundColor: isIT ? '#eef2ff' : '#faf5ff',
              borderColor: isIT ? '#c7d2fe' : '#e9d5ff',
              color: isIT ? '#4338ca' : '#7c3aed',
            }}
          >
            {isIT ? <Code className="w-4 h-4" /> : <Film className="w-4 h-4" />}
            {isIT ? 'Profil Développeur actif' : 'Profil Créateur actif'}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Parlons de votre projet</h1>
          <p className="text-xl text-gray-600">
            {isIT
              ? 'Alternance, stage, freelance — réponse sous 24h.'
              : 'Devis gratuit pour votre projet vidéo ou drone — réponse sous 24h.'}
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
                value="+33 6 XX XX XX XX"
                accentColor={accentColor}
              />
              <ContactItem
                icon={<Mail size={22} />}
                label="Email"
                value="clementgosse83@gmail.com"
                accentColor={accentColor}
              />
              <ContactItem
                icon={<MapPin size={22} />}
                label="Localisation"
                value="France entière"
                accentColor={accentColor}
              />
            </div>

            {/* Séparateur */}
            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-3 font-medium">Disponible aussi en :</p>
              <div className="flex gap-2 flex-wrap">
                {isIT
                  ? ['LinkedIn', 'GitHub'].map((s) => (
                      <span key={s} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg">{s}</span>
                    ))
                  : ['Instagram', 'YouTube', 'TikTok'].map((s) => (
                      <span key={s} className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-lg">{s}</span>
                    ))}
              </div>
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
  icon, label, value, accentColor,
}: {
  icon: React.ReactNode; label: string; value: string; accentColor: 'indigo' | 'purple';
}) => (
  <div className="flex items-center space-x-4">
    <div className={`${accentColor === 'indigo' ? 'bg-indigo-100 text-indigo-600' : 'bg-purple-100 text-purple-600'} p-3 rounded-full`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-semibold text-gray-900">{value}</p>
    </div>
  </div>
);
