'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getCertificate } from '../../lib/supabase';
import { generateCerfaPDF } from '../../lib/generatePDF';
import { Certificate } from '../../types';
import { Download, CheckCircle, Mail, Smartphone, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const fetchCertificate = async () => {
      if (!sessionId) {
        setIsLoading(false);
        return;
      }

      try {
        // In a real implementation, you'd get the certificate ID from the session
        // For now, we'll simulate success
        const mockCert: Certificate = {
          id: sessionId,
          email: 'user@example.com',
          seller_name: 'Dupont Jean',
          seller_address: '123 Rue de la Paix, 75001 Paris',
          seller_birth_date: '1980-01-15',
          seller_birth_place: 'Paris',
          buyer_name: 'Martin Sophie',
          buyer_address: '456 Avenue République, 69001 Lyon',
          buyer_birth_date: '1990-03-22',
          buyer_birth_place: 'Lyon',
          vehicle_brand: 'Peugeot',
          vehicle_model: '208',
          vehicle_year: 2018,
          license_plate: 'AB-123-CD',
          mileage: 75000,
          sale_price: 8500,
          sale_date: '2024-01-15',
          payment_status: 'paid'
        };
        
        setCertificate(mockCert);
        
        // Generate PDF for download
        const pdf = generateCerfaPDF(mockCert);
        const blob = pdf.output('blob');
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        
      } catch (error) {
        console.error('Error fetching certificate:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCertificate();
  }, [sessionId]);

  const handleDownload = () => {
    if (!downloadUrl || !certificate) return;
    
    setIsDownloading(true);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `certificat-cession-${certificate.license_plate}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsDownloading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Génération de votre certificat...</p>
        </div>
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">❌</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Erreur</h1>
          <p className="text-gray-600 mb-6">Impossible de récupérer votre certificat. Veuillez vérifier le lien ou contacter le support.</p>
          <Link 
            href="/"
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Paiement confirmé !
          </h1>
          <p className="text-xl text-gray-600">
            Votre certificat de cession est prêt
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Certificate Info */}
          <div className="bg-primary text-white p-6">
            <h2 className="text-xl font-semibold mb-2">Certificat de cession Cerfa 15776</h2>
            <p className="opacity-90">Document officiel conforme à la réglementation française</p>
          </div>

          <div className="p-6">
            {/* Vehicle Details */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Détails du véhicule</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Véhicule:</span>
                    <span className="font-medium">{certificate.vehicle_brand} {certificate.vehicle_model}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Année:</span>
                    <span className="font-medium">{certificate.vehicle_year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Plaque:</span>
                    <span className="font-medium">{certificate.license_plate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Prix:</span>
                    <span className="font-medium">{certificate.sale_price?.toLocaleString('fr-FR')} €</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Informations</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date de vente:</span>
                    <span className="font-medium">{new Date(certificate.sale_date).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{certificate.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Statut:</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Payé et généré
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Section */}
            <div className="border-t pt-6">
              <div className="bg-green-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Votre certificat est prêt !</h3>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleDownload}
                    disabled={isDownloading || !downloadUrl}
                    className="flex-1 flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    {isDownloading ? 'Téléchargement...' : 'Télécharger le PDF'}
                  </button>
                  
                  <button
                    onClick={() => window.print()}
                    className="flex-1 flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Imprimer
                  </button>
                </div>
              </div>

              {/* Important Notes */}
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <h4 className="font-semibold text-yellow-800 mb-2">Important à retenir :</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Conservez ce document précieusement</li>
                  <li>• Il doit être signé par le vendeur et l'acheteur</li>
                  <li>• L'acheteur a 15 jours pour faire le changement de propriétaire</li>
                  <li>• Une copie doit être envoyée à votre assureur</li>
                </ul>
              </div>

              {/* Support Info */}
              <div className="bg-blue-50 border rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Besoin d'aide ?</h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-blue-700">
                    <Mail className="w-4 h-4 mr-2" />
                    support@certificatcession.fr
                  </div>
                  <div className="flex items-center text-blue-700">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Service client 7j/7
                  </div>
                </div>
                <p className="text-blue-600 mt-2 text-xs">
                  Un lien de re-téléchargement vous a été envoyé par email et reste valide 30 jours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-8 space-x-4">
          <Link
            href="/generator"
            className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Créer un nouveau certificat
          </Link>
          
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}