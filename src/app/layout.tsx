import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Certificat de Cession Officiel | Cerfa 15776 en 3 minutes - 4,99€',
  description: 'Générez votre certificat de cession conforme en 3 minutes. Document Cerfa 15776 officiel, prêt à imprimer. Paiement sécurisé 4,99€.',
  keywords: 'certificat cession, cerfa 15776, vente voiture, document officiel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-primary">
                CertificatCession.fr
              </div>
              <nav className="hidden md:flex gap-6">
                <a href="/" className="text-gray-600 hover:text-primary">Accueil</a>
                <a href="/generator" className="text-gray-600 hover:text-primary">Générateur</a>
                <a href="#faq" className="text-gray-600 hover:text-primary">FAQ</a>
              </nav>
            </div>
          </div>
        </header>
        
        <main>{children}</main>
        
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <div className="text-lg font-semibold mb-4">CertificatCession.fr</div>
            <p className="text-gray-400 mb-4">
              Génération de certificats de cession conformes à la réglementation française
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-400">
              <a href="/mentions-legales" className="hover:text-white">Mentions légales</a>
              <a href="/politique-confidentialite" className="hover:text-white">Confidentialité</a>
              <a href="/contact" className="hover:text-white">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}