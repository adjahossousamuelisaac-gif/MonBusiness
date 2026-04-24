import { useState, useEffect } from 'react'
import * as saleService from '../services/saleService'
import { useProducts } from './useProducts'

export function useSales() {
    // États
    const [ventes, setVentes] = useState([])
    const [chargement, setChargement] = useState(true)
    const [erreur, setErreur] = useState(null)
    
    // On a besoin des produits pour vérifier les stocks
    const { produits, recharger: rechargerProduits } = useProducts()
    
    // Charger toutes les ventes au démarrage
    useEffect(() => {
        chargerVentes()
    }, [])
    
    async function chargerVentes() {
        setChargement(true)
        setErreur(null)
        
        try {
            const liste = await saleService.recupererToutesLesVentes()
            setVentes(liste)
        } catch (err) {
            setErreur("Impossible de charger les ventes")
            console.error(err)
        } finally {
            setChargement(false)
        }
    }
    
    // Ajouter une vente (met à jour le produit automatiquement)
    async function ajouterVente(nouvelleVente) {
        setChargement(true)
        
        try {
            const venteAjoutee = await saleService.ajouterVente(nouvelleVente)
            
            // Recharger la liste des ventes
            await chargerVentes()
            
            // Recharger les produits (car leurs stocks ont changé)
            await rechargerProduits()
            
            return venteAjoutee
            
        } catch (err) {
            setErreur(err.message || "Erreur lors de l'ajout de la vente")
            throw err
        } finally {
            setChargement(false)
        }
    }
    
    // Récupérer le stock disponible d'un produit
    function getStockDisponible(produitId) {
        const produit = produits.find(p => p.id === produitId)
        return produit ? produit.stockActuel : 0
    }
    
    // Récupérer le nom d'un produit
    function getNomProduit(produitId) {
        const produit = produits.find(p => p.id === produitId)
        return produit ? produit.nom : "Produit inconnu"
    }
    
    // Calculer le total des ventes
    const totalVentes = ventes.reduce((sum, vente) => sum + (Number(vente.montantTotal) || 0), 0)
    
    // Calculer le bénéfice total
    const beneficeTotal = ventes.reduce((sum, vente) => sum + (Number(vente.benefice) || 0), 0)
    
    // Formater les ventes avec le nom du produit
    const ventesFormatees = ventes.map(v => ({
        ...v,
        produitNom: getNomProduit(v.produitId)
    }))
    
    return {
        // États
        ventes: ventesFormatees,
        chargement,
        erreur,
        totalVentes,
        beneficeTotal,
        
        // Actions
        ajouterVente,
        recharger: chargerVentes,
        
        // Utilitaires
        getStockDisponible,
        getNomProduit
    }
}