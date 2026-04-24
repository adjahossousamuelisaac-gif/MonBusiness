import { useState, useEffect } from 'react'
import * as saleService from '../services/saleService'
import * as purchaseService from '../services/purchaseService'
import { useProducts } from './useProducts'

export function useDashboard() {
    // États
    const [ventesDuJour, setVentesDuJour] = useState({
        montantTotal: 0,
        beneficeTotal: 0,
        nombreVentes: 0
    })
    const [achatsDuJour, setAchatsDuJour] = useState({
        montantTotal: 0,
        nombreAchats: 0
    })
    const [chargement, setChargement] = useState(true)
    const [erreur, setErreur] = useState(null)
    
    // On a besoin des produits pour le stock total
    const { produits, chargement: chargementProduits } = useProducts()
    
    // Calculer la valeur totale du stock
    const valeurStockTotal = produits.reduce((total, produit) => {
        const stock = Number(produit.stockActuel) || 0
        const prix = Number(produit.prixMoyenPondere) || 0
        return total + (stock * prix)
    }, 0)
    
    // Charger les données du jour
    useEffect(() => {
        chargerDonneesDuJour()
    }, [])
    
    async function chargerDonneesDuJour() {
        setChargement(true)
        setErreur(null)
        
        try {
            const ventes = await saleService.getVentesDuJour()
            setVentesDuJour(ventes)
            
            const achats = await purchaseService.getAchatsDuJour()
            setAchatsDuJour(achats)
            
        } catch (err) {
            setErreur("Impossible de charger les données du tableau de bord")
            console.error(err)
        } finally {
            setChargement(false)
        }
    }
    
    return {
        // Données
        ventesDuJour,
        achatsDuJour,
        valeurStockTotal,
        nombreProduits: produits.length,
        chargement: chargement || chargementProduits,
        erreur,
        
        // Actions
        recharger: chargerDonneesDuJour
    }
}