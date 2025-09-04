'use client';

import { Certificate } from '../types';
import { VEHICLE_BRANDS } from '../lib/constants';

interface FormVehiculeProps {
  data: Partial<Certificate>;
  onChange: (data: Partial<Certificate>) => void;
}

export default function FormVehicule({ data, onChange }: FormVehiculeProps) {
  const handleChange = (field: string, value: string | number) => {
    onChange({ [field]: value });
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Étape 3/4 : Informations du véhicule
      </h2>
      <p className="text-gray-600 mb-8">
        Renseignez les caractéristiques techniques du véhicule cédé.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Marque *
          </label>
          <select
            value={data.vehicle_brand || ''}
            onChange={(e) => handleChange('vehicle_brand', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Sélectionnez une marque</option>
            {VEHICLE_BRANDS.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Modèle *
          </label>
          <input
            type="text"
            value={data.vehicle_model || ''}
            onChange={(e) => handleChange('vehicle_model', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: 208, Golf, Clio..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Année de première mise en circulation *
          </label>
          <select
            value={data.vehicle_year || ''}
            onChange={(e) => handleChange('vehicle_year', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Sélectionnez l'année</option>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Numéro d'immatriculation *
          </label>
          <input
            type="text"
            value={data.license_plate || ''}
            onChange={(e) => handleChange('license_plate', e.target.value.toUpperCase())}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: AB-123-CD"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Numéro VIN (optionnel)
          </label>
          <input
            type="text"
            value={data.vehicle_vin || ''}
            onChange={(e) => handleChange('vehicle_vin', e.target.value.toUpperCase())}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: WDB1234567890123"
            maxLength={17}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kilométrage *
          </label>
          <input
            type="number"
            value={data.mileage || ''}
            onChange={(e) => handleChange('mileage', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: 75000"
            min="0"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prix de vente (€) *
          </label>
          <input
            type="number"
            value={data.sale_price || ''}
            onChange={(e) => handleChange('sale_price', parseFloat(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: 8500"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date de vente *
          </label>
          <input
            type="date"
            value={data.sale_date || ''}
            onChange={(e) => handleChange('sale_date', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>
      </div>

      <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
        <p className="text-sm text-yellow-800">
          ⚠️ <strong>Important :</strong> Vérifiez bien ces informations, elles doivent correspondre exactement à votre carte grise.
        </p>
      </div>
    </div>
  );
}