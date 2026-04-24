import React, { useEffect } from 'react'
import Button from './Button'
import '../../styles/components/modal.css'

function Modal({ 
    estOuverte = false, 
    surFermeture = () => {}, 
    titre = "", 
    children, 
    taille = "md",
    fermerSurClicExterne = true
}) {
    
    // Bloquer le défilement du body quand la modale est ouverte
    useEffect(() => {
        if (estOuverte) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [estOuverte])
    
    // Fermer avec la touche Échap
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && estOuverte) {
                surFermeture()
            }
        }
        
        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [estOuverte, surFermeture])
    
    // Ne rien afficher si la modale est fermée
    if (!estOuverte) return null
    
    const taillesModal = {
        sm: 'modal-sm',
        md: 'modal-md',
        lg: 'modal-lg'
    }
    
    // Gestion du clic sur l'overlay
    const handleOverlayClick = (e) => {
        if (fermerSurClicExterne && e.target === e.currentTarget) {
            surFermeture()
        }
    }
    
    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className={`modal-conteneur ${taillesModal[taille]}`}>
                <div className="modal-header">
                    <h2 className="modal-titre">{titre}</h2>
                    <button 
                        className="modal-fermeture"
                        onClick={surFermeture}
                        aria-label="Fermer"
                    >
                        ×
                    </button>
                </div>
                
                <div className="modal-corps">
                    {children}
                </div>
                
                <div className="modal-footer">
                    <Button 
                        variant="secondary" 
                        onClick={surFermeture}
                    >
                        Annuler
                    </Button>
                    {/* Le contenu du footer sera défini par le parent */}
                </div>
            </div>
        </div>
    )
}

export default Modal