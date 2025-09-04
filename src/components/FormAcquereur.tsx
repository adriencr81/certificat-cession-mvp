'use client';

import { Certificate } from '../types';

interface FormAcquereurProps {
  data: Partial<Certificate>;
  onChange: (data: Partial<Certificate>) => void;
}

export default function FormAcquereur({ data, onChange }: FormAcquereurProps) {
  const handleChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  const copyFromSeller = () => {
    onChange({
      buyer_name: data.seller_name,
      buyer_address: data.seller_address,
      buyer_birth_date: data.seller_birth_date,
      buyer_birth_place: data.seller_birth_place,
    });
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Étape 2/4 : Informations de l'acheteur
      </h2>
      <p className="text-gray-600 mb-6">
        Renseignez les informations de la personne qui achète le véhicule.
      </p>

      <button
        type="button"
        onClick={copyFromSeller}
        className="mb-6 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
      >
        👤 Même personne que le vendeur (transfert familial)
      </button>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom et prénom *
          </label>
          <input
            type="text"
            value={data.buyer_name || ''}
            onChange={(e) => handleChange('buyer_name', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: Martin Sophie"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date de naissance *
          </label>
          <input
            type="date"
            value={data.buyer_birth_date || ''}
            onChange={(e) => handleChange('buyer_birth_date', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Adresse complète *
          </label>
          <textarea
            value={data.buyer_address || ''}
            onChange={(e) => handleChange('buyer_address', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: 456 Avenue de la République, 69001 Lyon"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lieu de naissance *
          </label>
          <input
            type="text"
            value={data.buyer_birth_place || ''}
            onChange={(e) => handleChange('buyer_birth_place', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: Lyon"
            required
          />
        </div>
      </div>
    </div>
  );
}