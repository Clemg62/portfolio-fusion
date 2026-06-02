import React from "react";
import { Button } from "../components/Button";

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-relaxed tracking-tight">
            Politique{" "}
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 pb-1">
              de confidentialité
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Protéger vos données, ma priorité.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {[
            {
              title: "Introduction",
              text: "La confidentialité de vos données est essentielle. Je m'engage à respecter votre vie privée et à protéger les informations que vous me confiez via ce portfolio.",
            },
            {
              title: "Données collectées",
              text: "Je collecte uniquement les informations nécessaires pour répondre à vos demandes de contact : nom, email et détails de votre projet. Des données de navigation anonymisées peuvent être recueillies via cookies.",
            },
            {
              title: "Utilisation des données",
              text: "Vos données servent exclusivement à communiquer avec vous concernant des opportunités professionnelles ou des projets. Aucune utilisation à des fins de prospection.",
            },
            {
              title: "Partage des données",
              text: "Vos informations ne sont jamais vendues ni partagées avec des tiers. Le seul cas de partage concerne EmailJS, utilisé pour l'envoi sécurisé des emails.",
            },
            {
              title: "Vos droits",
              text: "Conformément au RGPD, vous pouvez accéder, rectifier ou supprimer vos données à tout moment en me contactant à clementgosse83@gmail.com.",
            },
          ].map(({ title, text }) => (
            <div key={title}>
              <h2 className="text-2xl font-bold text-indigo-700 mb-3">{title}</h2>
              <p className="text-gray-700 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-indigo-900 to-gray-900">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-4">La sécurité au cœur du code</h2>
            <p className="text-indigo-200 mb-8">
              L'intégrité de vos données est assurée, de la prise de contact jusqu'à la livraison du projet.
            </p>
            <Button
              className="bg-indigo-600 text-white hover:bg-indigo-500 px-8 py-3 rounded-lg font-bold"
              onClick={() => window.history.back()}
            >
              Retourner sur le site
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
