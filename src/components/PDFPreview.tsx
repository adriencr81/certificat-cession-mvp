'use client';

import { useState } from 'react';
import { Certificate } from '../types';
import { CERTIFICATE_PRICE, LEAD_TYPES } from '../lib/constants';
import { generateCerfaPDF } from '../lib/generatePDF';
import { Download, CreditCard, Check } from 'lucide-react';

interface PDFPreviewProps {
  data: Certificate;
  onPayment: () => void;
}

export default function PDFPreview({ data, onPayment }: PDFPreviewProps) {
  const [leadConsent, setLeadConsent] = useState<Record<string, boolean>>({
    assurance: false,
    reprise: false,
    financement: false,
  });
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);

  const handleConsentChange = (type: string, checked: boolean) => {
    setLeadConsent(prev => ({ ...prev, [type]: checked }));
  };

  const generatePreview = () => {
    setIsGeneratingPreview(true);
    try {
      const pdf = generateCerfaPDF(data);
      const pdfBlob = pdf.output('blob');
      const url = URL.createObjectURL(pdfBlob);
      
      // Open preview in new tab
      window.open(url, '_blank');
    } catch (error) {
      console.error('Error generating preview:', error);
      alert('Erreur lors de la génération de l\'aperçu');
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Étape 4/4 : Récapitulatif et paiement
      </h2>

      {/* Récapitulatif des données */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Récapitulatif de votre certificat</h3>
        
        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Vendeur</h4>
            <p>{data.seller_name}</p>
            <p className="text-gray-600">{data.seller_address}</p>
            <p className="text-gray-600">Né(e) le {new Date(data.seller_birth_date).toLocaleDateString('fr-FR')} à {data.seller_birth_place}</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Acheteur</h4>
            <p>{data.buyer_name}</p>
            <p className="text-gray-600">{data.buyer_address}</p>
            <p className="text-gray-600">Né(e) le {new Date(data.buyer_birth_date).toLocaleDateString('fr-FR')} à {data.buyer_birth_place}</p>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-semibold text-gray-700 mb-2">Véhicule</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-gray-600">Marque:</span>
                <p className="font-medium">{data.vehicle_brand}</p>
              </div>
              <div>
                <span className="text-gray-600">Modèle:</span>
                <p className="font-medium">{data.vehicle_model}</p>
              </div>
              <div>
                <span className="text-gray-600">Année:</span>
                <p className="font-medium">{data.vehicle_year}</p>
              </div>
              <div>
                <span className="text-gray-600">Plaque:</span>
                <p className="font-medium">{data.license_plate}</p>
              </div>
              <div>
                <span className="text-gray-600">Kilométrage:</span>
                <p className="font-medium">{data.mileage?.toLocaleString('fr-FR')} km</p>
              </div>
              <div>
                <span className="text-gray-600">Prix:</span>
                <p className="font-medium">{data.sale_price?.toLocaleString('fr-FR')} €</p>
              </div>
              <div>
                <span className="text-gray-600">Date:</span>
                <p className="font-medium">{new Date(data.sale_date).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={generatePreview}
          disabled={isGeneratingPreview}
          className="mt-4 flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4 mr-2" />
          {isGeneratingPreview ? 'Génération...' : 'Aperçu du PDF'}
        </button>
      </div>

      {/* Consentement leads */}
      <div className="bg-blue-50 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          Offres privilégiées (optionnel)
        </h3>
        
        <p className="text-gray-700 mb-4">
          Recevez des offres personnalisées de nos partenaires de confiance :
        </p>

        <div className="space-y-3">
          {Object.entries(LEAD_TYPES).map(([key, label]) => (
            <label key={key} className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={leadConsent[key]}
                onChange={(e) => handleConsentChange(key, e.target.checked)}
                className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <div>
                <span className="font-medium text-gray-700">{label}</span>
                <p className="text-sm text-gray-600">
                  {key === 'assurance' && 'Assurance auto à prix réduit adaptée à votre profil'}
                  {key === 'reprise' && 'Estimation gratuite pour le rachat de votre prochain véhicule'}
                  {key === 'financement' && 'Solutions de crédit auto aux meilleurs taux'}
                </p>
              </div>
            </label>
          ))}
        </div>

        <div className="mt-4 p-3 bg-blue-100 rounded">
          <p className="text-sm text-blue-800">
            Cette option nous aide à maintenir un prix bas<br/>
            Maximum 2-3 contacts par partenaire, aucune revente à des tiers<br/>
            Vous pouvez vous désinscrire à tout moment
          </p>
        </div>
      </div>

      {/* Section paiement */}
      <div className="bg-white border-2 border-primary rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-center">
          Votre certificat est prêt !
        </h3>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-semibold">Certificat de cession Cerfa 15776</h4>
              <ul className="text-sm text-gray-600 mt-2 space-y-1">
                <li className="flex items-center"><Check className="w-4 h-4 text-green-600 mr-2" />Format PDF haute qualité</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-600 mr-2" />100% conforme réglementation</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-600 mr-2" />Téléchargement instantané</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-600 mr-2" />Lien de sauvegarde 30 jours</li>
              </ul>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{CERTIFICATE_PRICE}€</div>
              <div className="text-sm text-gray-600">TTC</div>
            </div>
          </div>
        </div>

        <button
          onClick={onPayment}
          className="w-full flex items-center justify-center px-6 py-4 bg-primary text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <CreditCard className="w-5 h-5 mr-3" />
          Payer {CERTIFICATE_PRICE}€ et télécharger
        </button>

        <div className="mt-4 text-center text-sm text-gray-600">
          Paiement sécurisé par Stripe • Satisfaction garantie
        </div>
      </div>
    </div>
  );
}