import Link from 'next/link';
import Image from 'next/image';
import './not-found.css';

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-icon-wrapper">
          <Image 
            src="/images/Logo.png" 
            alt="Logo SportApp" 
            width={60} 
            height={60} 
          />
        </div>
        
        <h1 className="not-found-error-code">404</h1>
        <h2 className="not-found-title">Oups ! Page introuvable</h2>
        <p className="not-found-text">
          Il semble que vous ayez couru un peu trop loin. La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        
        <Link href="/" className="not-found-button">
          Retourner à l'accueil
        </Link>
      </div>
    </div>
  );
}