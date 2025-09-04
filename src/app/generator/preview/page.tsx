// src/app/generator/preview/page.tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { generatePDF } from '@/lib/generatePDF';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface FormData {
  vendeur: {
    nom: string;
    prenom: string;
    dateNaissance: string;
    lieuNaissance: string;
    adresse: string;
    codePostal: string;
    ville: string;
  };
  acquereur: {
    nom: string;
    prenom: string;
    dateNaissance: string;
    lieuNaissance: string;
    adresse: string;
    codePostal: string;
    ville: string;
  };
  vehicule: {
    dateCession: string;
    immatriculation: string;
    marque: string;
    type: string;
    modele: string;
    numFormulaire: string;
    kilometrage: string;
  };
}

export default function PreviewPage() {
  const pdfRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<FormData | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Marquer que nous sommes côté client
    setIsClient(true);
    
    // Récupérer les données depuis localStorage uniquement côté client
    const savedData = localStorage.getItem('cessionData');
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error parsing saved data:', error);
        setFormData(null);
      }
    }

    // Alternative: récupérer depuis les paramètres d'URL
    const dataParam = searchParams.get('data');
    if (dataParam) {
      try {
        setFormData(JSON.parse(decodeURIComponent(dataParam)));
      } catch (error) {
        console.error('Error parsing URL data:', error);
      }
    }
  }, [searchParams]);

  const handleDownloadFree = () => {
    if (pdfRef.current) {
      generatePDF('pdf-preview', 'certificat-cession-gratuit');
    }
  };

  const handleGoPremium = () => {
    window.location.href = 'https://buy.stripe.com/test_...'; // Lien de test Stripe
  };

  // Pendant le SSR ou le chargement initial, afficher un squelette
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-6"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-4">
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Si les données ne sont pas chargées après le rendu client
  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 mb-4">Chargement des données...</p>
          <Link 
            href="/generator" 
            className="text-blue-600 hover:text-blue-800 inline-block"
          >
            ← Retour au formulaire
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Aperçu de votre certificat</h1>
        
        <div className="mb-6">
          <Link 
            href="/generator" 
            className="text-blue-600 hover:text-blue-800 inline-flex items-center"
          >
            ← Modifier les informations
          </Link>
        </div>

        {/* Prévisualisation du PDF */}
        <div 
          id="pdf-preview" 
          ref={pdfRef} 
          className="bg-white p-8 border border-gray-300 font-sans"
        >
          <h1 className="text-xl font-bold text-center mb-6 uppercase">
            Certificat de Cession d'un Véhicule
          </h1>
          
          {/* Section Vendeur */}
          <div className="mb-6">
            <h2 className="font-semibold mb-3 border-b border-gray-300 pb-1">
              I - IDENTITÉ DU CÉDANT (Vendeur)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div><span className="font-medium">Nom:</span> {formData.vendeur.nom}</div>
              <div><span className="font-medium">Prénom:</span> {formData.vendeur.prenom}</div>
              <div><span className="font-medium">Date de naissance:</span> {formData.vendeur.dateNaissance}</div>
              <div><span className="font-medium">Lieu de naissance:</span> {formData.vendeur.lieuNaissance}</div>
              <div className="md:col-span-2">
                <span className="font-medium">Adresse:</span> {formData.vendeur.adresse}
              </div>
              <div><span className="font-medium">Code Postal:</span> {formData.vendeur.codePostal}</div>
              <div><span className="font-medium">Ville:</span> {formData.vendeur.ville}</div>
            </div>
          </div>

          {/* Section Acquéreur */}
          <div className="mb-6">
            <h2 className="font-semibold mb-3 border-b border-gray-300 pb-1">
              II - IDENTITÉ DE L'ACQUÉREUR (Acheteur)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div><span className="font-medium">Nom:</span> {formData.acquereur.nom}</div>
              <div><span className="font-medium">Prénom:</span> {formData.acquereur.prenom}</div>
              <div><span className="font-medium">Date de naissance:</span> {formData.acquereur.dateNaissance}</div>
              <div><span className="font-medium">Lieu de naissance:</span> {formData.acquereur.lieuNaissance}</div>
              <div className="md:col-span-2">
                <span className="font-medium">Adresse:</span> {formData.acquereur.adresse}
              </div>
              <div><span className="font-medium">Code Postal:</span> {formData.acquereur.codePostal}</div>
              <div><span className="font-medium">Ville:</span> {formData.acquereur.ville}</div>
            </div>
          </div>

          {/* Section Véhicule */}
          <div>
            <h2 className="font-semibold mb-3 border-b border-gray-300 pb-1">
              III - IDENTITÉ DU VÉHICULE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div><span className="font-medium">Date de cession:</span> {formData.vehicule.dateCession}</div>
              <div><span className="font-medium">Immatriculation:</span> {formData.vehicule.immatriculation}</div>
              <div><span className="font-medium">Marque:</span> {formData.vehicule.marque}</div>
              <div><span className="font-medium">Type:</span> {formData.vehicule.type}</div>
              <div><span className="font-medium">Modèle:</span> {formData.vehicule.modele}</div>
              <div><span className="font-medium">N° de formule:</span> {formData.vehicule.numFormulaire}</div>
              <div><span className="font-medium">Kilométrage:</span> {formData.vehicule.kilometrage} km</div>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <button 
            onClick={handleDownloadFree} 
            className="bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg transition-colors"
          >
            📄 Télécharger Gratuit
          </button>
          
          <button 
            onClick={handleGoPremium} 
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg transition-colors"
          >
            🎯 Version Premium - 2,90€
          </button>
        </div>

        <div className="text-center mt-6 text-sm text-gray-500">
          <p>La version premium inclut un PDF haute qualité sans filigrane</p>
        </div>
      </div>
    </div>
  );
}