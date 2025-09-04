'use client';

import { useState, useEffect } from 'react';
import { Certificate, FormStep } from '../../types';
import { FORM_STEPS } from '../../lib/constants';
import FormVendeur from '../../components/FormVendeur';
import FormAcquereur from '../../components/FormAcquereur';
import FormVehicule from '../../components/FormVehicule';
import PDFPreview from '../../components/PDFPreview';
import { saveCertificate } from '../../lib/supabase';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function GeneratorPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Certificate>>({});
  const [steps, setSteps] = useState<FormStep[]>(FORM_STEPS);
  const [isLoading, setIsLoading] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('certificate-draft');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      localStorage.setItem('certificate-draft', JSON.stringify(formData));
    }
  }, [formData]);

  const updateFormData = (newData: Partial<Certificate>) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.seller_name && formData.seller_address && 
                 formData.seller_birth_date && formData.seller_birth_place && 
                 formData.email);
      case 2:
        return !!(formData.buyer_name && formData.buyer_address && 
                 formData.buyer_birth_date && formData.buyer_birth_place);
      case 3:
        return !!(formData.vehicle_brand && formData.vehicle_model && 
                 formData.vehicle_year && formData.license_plate && 
                 formData.mileage && formData.sale_price && formData.sale_date);
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < 4) {
      // Mark current step as completed
      setSteps(prev => prev.map(step => 
        step.step === currentStep 
          ? { ...step, isCompleted: true }
          : step
      ));
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handlePayment = async () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      alert('Veuillez compléter tous les champs obligatoires');
      return;
    }

    setIsLoading(true);
    
    try {
      // Save certificate to database
      const certificate = await saveCertificate({
        ...formData as Certificate,
        payment_status: 'pending'
      });

      // Redirect to Stripe Checkout
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ certificateId: certificate.id })
      });

      const { url } = await response.json();
      window.location.href = url;
      
    } catch (error) {
      console.error('Error:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <FormVendeur data={formData} onChange={updateFormData} />;
      case 2:
        return <FormAcquereur data={formData} onChange={updateFormData} />;
      case 3:
        return <FormVehicule data={formData} onChange={updateFormData} />;
      case 4:
        return <PDFPreview data={formData as Certificate} onPayment={handlePayment} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Progress Bar */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step.step === currentStep 
                    ? 'bg-primary text-white'
                    : step.isCompleted 
                    ? 'bg-secondary text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step.step}
                </div>
                <span className={`ml-2 font-medium ${
                  step.step === currentStep ? 'text-primary' : 'text-gray-600'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-4 ${
                    step.isCompleted ? 'bg-secondary' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow">
          {renderStep()}
        </div>

        {/* Navigation */}
        {currentStep < 4 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="flex items-center px-6 py-3 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Précédent
            </button>

            <button
              onClick={nextStep}
              disabled={!validateStep(currentStep)}
              className="flex items-center px-6 py-3 bg-primary text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
            >
              Suivant
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}