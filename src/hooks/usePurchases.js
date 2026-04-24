import { useState, useEffect, useCallback } from 'react'
import * as purchaseService from '../services/purchaseService'
import { useProducts } from './useProducts'

export function usePurchases() {
    // États
    const [achats, setAchats] = useState([])
    const [chargement, setChargement] = useState(true)
    const [erreur, setErreur] = useState(null)
    
    // On a besoin des produits pour connaître leurs noms dans l'affichage
    const { produits, recharger: rechargerProduits } = useProducts()
    
    // Charger tous les achats au démarrage
    useEffect(() => {
        chargerAchats()
    }, [])
    
    async function chargerAchats() {
        setChargement(true)
        setErreur(null)
        
        try {
            const liste = await purchaseService.recupererTousLesAchats()
            setAchats(liste)
        } catch (err) {
            setErreur("Impossible de charger les achats")
            console.error(err)
        } finally {
            setChargement(false)
        }
    }
    
    // Ajouter un achat (met à jour le produit automatiquement)
    async function ajouterAchat(nouvelAchat) {
        setChargement(true)
        
        try {
            const achatAjoute = await purchaseService.ajouterAchat(nouvelAchat)
            
            // Recharger la liste des achats
            await chargerAchats()
            
            // Recharger les produits (car leurs stocks/prix ont changé)
            await rechargerProduits()
            
            return achatAjoute
            
        } catch (err) {
            setErreur(err.message || "Erreur lors de l'ajout de l'achat")
            throw err
        } finally {
            setChargement(false)
        }
    }
    
    // Récupérer le nom d'un produit à partir de son id
    function getNomProduit(produitId) {
        const produit = produits.find(p => p.id === produitId)
        return produit ? produit.nom : "Produit inconnu"
    }
    
    // Calculer le total des achats
    const totalAchats = achats.reduce((sum, achat) => sum + (Number(achat.montantTotal) || 0), 0)
    
    // Formater les achats avec le nom du produit
    const achatsFormates = achats.map(a => ({
        ...a,
        produitNom: getNomProduit(a.produitId)
    }))

    return {
        // États
        achats: achatsFormates,
        chargement,
        erreur,
        totalAchats,
        
        // Actions
        ajouterAchat,
        recharger: chargerAchats,
        
        // Utilitaires
        getNomProduit
    }
}