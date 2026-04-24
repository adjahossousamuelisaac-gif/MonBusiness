import { useState, useEffect, useCallback } from 'react'
import * as productService from '../services/productService'

export function useProducts() {
    // États
    const [produits, setProduits] = useState([])
    const [chargement, setChargement] = useState(true)
    const [erreur, setErreur] = useState(null)
    const [termeRecherche, setTermeRecherche] = useState('')
    
    // Charger les produits au démarrage
    useEffect(() => {
        chargerProduits()
    }, [])
    
    // Recharger quand le terme de recherche change
    useEffect(() => {
        if (termeRecherche === '') {
            chargerProduits()
        } else {
            rechercherProduits(termeRecherche)
        }
    }, [termeRecherche])
    
    // Fonction pour charger tous les produits
    async function chargerProduits() {
        setChargement(true)
        setErreur(null)
        
        try {
            const liste = await productService.recupererTousLesProduits()
            setProduits(liste)
        } catch (err) {
            setErreur("Impossible de charger les produits")
            console.error(err)
        } finally {
            setChargement(false)
        }
    }
    
    // Fonction pour rechercher des produits
    async function rechercherProduits(texte) {
        setChargement(true)
        
        try {
            const resultats = await productService.rechercherProduitsParNom(texte)
            setProduits(resultats)
        } catch (err) {
            setErreur("Erreur lors de la recherche")
        } finally {
            setChargement(false)
        }
    }
    
    // Ajouter un produit
    async function ajouterProduit(nouveauProduit) {
        setChargement(true)
        
        try {
            const produitAjoute = await productService.ajouterProduit(nouveauProduit)
            // Recharger la liste pour être à jour
            await chargerProduits()
            return produitAjoute
        } catch (err) {
            setErreur(err.message || "Erreur lors de l'ajout")
            throw err
        } finally {
            setChargement(false)
        }
    }
    
    // Modifier un produit
    async function modifierProduit(id, nouvellesValeurs) {
        setChargement(true)
        
        try {
            const produitModifie = await productService.modifierProduit(id, nouvellesValeurs)
            await chargerProduits()
            return produitModifie
        } catch (err) {
            setErreur(err.message || "Erreur lors de la modification")
            throw err
        } finally {
            setChargement(false)
        }
    }
    
    // Supprimer un produit
    async function supprimerProduit(id) {
        // Demander confirmation
        const confirmation = window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")
        if (!confirmation) return false
        
        setChargement(true)
        
        try {
            // Vérifier si on peut supprimer
            const peutSupprimer = await productService.peutSupprimerProduit(id)
            
            if (!peutSupprimer) {
                setErreur("Ce produit a un historique d'achats ou de ventes et ne peut pas être supprimé")
                return false
            }
            
            await productService.supprimerProduit(id)
            await chargerProduits()
            return true
            
        } catch (err) {
            setErreur(err.message || "Erreur lors de la suppression")
            return false
        } finally {
            setChargement(false)
        }
    }
    
    // Retourner tout ce dont les composants ont besoin
    return {
        // États
        produits,
        chargement,
        erreur,
        termeRecherche,
        
        // Actions
        setTermeRecherche,
        ajouterProduit,
        modifierProduit,
        supprimerProduit,
        recharger: chargerProduits
    }
}