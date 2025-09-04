import jsPDF from 'jspdf';
import { Certificate } from '../types';

export const generateCerfaPDF = (data: Certificate): jsPDF => {
  const doc = new jsPDF('p', 'mm', 'a4');
  
  // Header officiel Cerfa
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('CERTIFICAT DE CESSION D\'UN VÉHICULE', 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Cerfa n° 15776*01', 105, 28, { align: 'center' });
  
  // Cadre principal
  doc.rect(15, 35, 180, 220);
  
  // Section VENDEUR
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('VENDEUR (cédant)', 20, 45);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Nom et prénom :', 20, 55);
  doc.text(data.seller_name, 65, 55);
  
  doc.text('Adresse complète :', 20, 65);
  const sellerAddressLines = doc.splitTextToSize(data.seller_address, 120);
  doc.text(sellerAddressLines, 20, 73);
  
  doc.text('Né(e) le :', 20, 90);
  doc.text(new Date(data.seller_birth_date).toLocaleDateString('fr-FR'), 45, 90);
  doc.text('à :', 90, 90);
  doc.text(data.seller_birth_place, 100, 90);
  
  // Section ACHETEUR
  doc.setFont('helvetica', 'bold');
  doc.text('ACHETEUR (cessionnaire)', 20, 110);
  
  doc.setFont('helvetica', 'normal');
  doc.text('Nom et prénom :', 20, 120);
  doc.text(data.buyer_name, 65, 120);
  
  doc.text('Adresse complète :', 20, 130);
  const buyerAddressLines = doc.splitTextToSize(data.buyer_address, 120);
  doc.text(buyerAddressLines, 20, 138);
  
  doc.text('Né(e) le :', 20, 155);
  doc.text(new Date(data.buyer_birth_date).toLocaleDateString('fr-FR'), 45, 155);
  doc.text('à :', 90, 155);
  doc.text(data.buyer_birth_place, 100, 155);
  
  // Section VÉHICULE
  doc.setFont('helvetica', 'bold');
  doc.text('CARACTÉRISTIQUES DU VÉHICULE', 20, 175);
  
  doc.setFont('helvetica', 'normal');
  doc.text('Marque :', 20, 185);
  doc.text(data.vehicle_brand, 50, 185);
  
  doc.text('Modèle :', 110, 185);
  doc.text(data.vehicle_model, 135, 185);
  
  doc.text('Première mise en circulation :', 20, 195);
  doc.text(data.vehicle_year.toString(), 85, 195);
  
  doc.text('N° d\'immatriculation :', 20, 205);
  doc.text(data.license_plate, 80, 205);
  
  if (data.vehicle_vin) {
    doc.text('N° VIN :', 110, 205);
    doc.text(data.vehicle_vin, 135, 205);
  }
  
  doc.text('Kilométrage :', 20, 215);
  doc.text(`${data.mileage.toLocaleString('fr-FR')} km`, 60, 215);
  
  doc.text('Prix de cession :', 110, 215);
  doc.text(`${data.sale_price.toLocaleString('fr-FR')} €`, 155, 215);
  
  // Date et signatures
  doc.text(`Cédé le : ${new Date(data.sale_date).toLocaleDateString('fr-FR')}`, 20, 235);
  
  doc.text('Signature du vendeur', 30, 245);
  doc.text('Signature de l\'acheteur', 120, 245);
  
  // Mentions légales
  doc.setFontSize(8);
  doc.text('Document généré électroniquement - Conforme à la réglementation en vigueur', 105, 270, { align: 'center' });
  
  return doc;
};