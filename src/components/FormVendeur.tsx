'use client';

import { Certificate } from '../types';

interface FormVendeurProps {
  data: Partial<Certificate>;
  onChange: (data: Partial<Certificate>) => void;
}

export default function FormVendeur({ data, onChange }: FormVendeurProps) {
  const handleChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Étape 1/4 : Informations du vendeur
      </h2>
      <p className="text-gray-600 mb-8">
        Renseignez vos informations personnelles en tant que vendeur du véhicule.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom et prénom *
          </label>
          <input
            type="text"
            value={data.seller_name || ''}
            onChange={(e) => handleChange('seller_name', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: Dupont Jean"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            value={data.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="votre@email.fr"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Adresse complète *
          </label>
          <textarea
            value={data.seller_address || ''}
            onChange={(e) => handleChange('seller_address', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: 123 Rue de la Paix, 75001 Paris"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date de naissance *
          </label>
          <input
            type="date"
            value={data.seller_birth_date || ''}
            onChange={(e) => handleChange('seller_birth_date', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lieu de naissance *
          </label>
          <input
            type="text"
            value={data.seller_birth_place || ''}
            onChange={(e) => handleChange('seller_birth_place', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: Paris"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Téléphone (optionnel)
          </label>
          <input
            type="tel"
            value={data.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: 06 12 34 56 78"
          />
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 <strong>Information :</strong> Ces données serviront uniquement à générer votre certificat de cession conforme.
        </p>
      </div>
    </div>
  );
}