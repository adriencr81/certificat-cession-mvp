import Link from 'next/link';
import { CheckCircle, Star, Users, Shield, Clock, Download } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Créez votre certificat de cession 
          <span className="text-primary block mt-2">officiel en 3 minutes</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Document Cerfa 15776 100% conforme • Génération instantanée • Seulement 4,99€
        </p>
        
        {/* Trust Signals */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-gray-600">4.8/5 (1,247 avis)</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-5 h-5" />
            <span>Plus de 15,000 certificats générés</span>
          </div>
        </div>
        
        <Link
          href="/generator"
          className="inline-flex items-center px-8 py-4 bg-primary text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          Commencer mon certificat
        </Link>
        
        <p className="text-gray-500 mt-4 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4" />
          Vous ne payez qu'à la fin
        </p>
      </section>
      
      {/* Benefits */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <CheckCircle className="w-16 h-16 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">100% Conforme</h3>
              <p className="text-gray-600">Document Cerfa officiel respectant la réglementation française</p>
            </div>
            
            <div className="text-center p-6">
              <Clock className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">3 Minutes Chrono</h3>
              <p className="text-gray-600">Interface simple et rapide, optimisée mobile et desktop</p>
            </div>
            
            <div className="text-center p-6">
              <Download className="w-16 h-16 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Téléchargement Instantané</h3>
              <p className="text-gray-600">PDF haute qualité prêt à imprimer + lien de sauvegarde 30 jours</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Questions fréquentes</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">❓ Est-ce que c'est légal ?</h3>
              <p className="text-gray-600">✅ Oui, notre certificat est 100% conforme au Cerfa 15776 officiel et respecte toute la réglementation française.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">❓ Puis-je modifier après paiement ?</h3>
              <p className="text-gray-600">✅ Oui, vous disposez d'un lien de modification pendant 48h après l'achat.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">❓ Et si je fais une erreur ?</h3>
              <p className="text-gray-600">✅ Notre support client vous aide immédiatement et nous garantissons un remboursement si besoin.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}