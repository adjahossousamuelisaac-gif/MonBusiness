import { 
    MAGASINS, 
    getAllItems, 
    ajouterElement, 
    getItemsParIndex 
} from './storageService'

import { 
    recupererProduitParId, 
    mettreAJourPrixMoyen 
} from './productService'

// FONCTIONS PRINCIPALES

/**
 * Récupère tous les achats
 * @returns {Promise<Array>} Liste de tous les achats
 */
export async function recupererTousLesAchats() {
    try {
        const achats = await getAllItems(MAGASINS.ACHATS)
        // Trier par date (les plus récents d'abord)
        return achats.sort((a, b) => b.date - a.date)
    } catch (erreur) {
        console.error("Erreur lors de la récupération des achats:", erreur)
        return []
    }
}

/**
 * Récupère les achats d'un produit spécifique
 * @param {string} produitId - L'id du produit
 * @returns {Promise<Array>} Liste des achats pour ce produit
 */
export async function recupererAchatsParProduit(produitId) {
    try {
        const achats = await getItemsParIndex(
            MAGASINS.ACHATS, 
            "parProduit", 
            produitId
        )
        return achats.sort((a, b) => b.date - a.date)
    } catch (erreur) {
        console.error("Erreur lors de la récupération des achats par produit:", erreur)
        return []
    }
}

/**
 * Ajoute un nouvel achat
 * C'est le cœur du fichier : il met à jour le produit automatiquement
 * @param {Object} achat - L'achat à ajouter (sans id)
 * @returns {Promise<Object>} L'achat ajouté
 */
export async function ajouterAchat(achat) {
    // Validation des données
    if (!achat.produitId) {
        throw new Error("L'id du produit est obligatoire")
    }
    
    if (!achat.quantite || achat.quantite <= 0) {
        throw new Error("La quantité doit être supérieure à 0")
    }
    
    if (!achat.montantTotal || achat.montantTotal <= 0) {
        throw new Error("Le montant total doit être supérieur à 0")
    }
    
    // Calculer le prix unitaire
    const prixUnitaire = achat.montantTotal / achat.quantite
    
    // Vérifier que le produit existe
    const produit = await recupererProduitParId(achat.produitId)
    if (!produit) {
        throw new Error("Produit non trouvé")
    }
    
    // Préparer l'achat
    const nouvelAchat = {
        id: genererId(),
        produitId: achat.produitId,
        quantite: Number(achat.quantite),
        montantTotal: Number(achat.montantTotal),
        prixUnitaire: Math.round(prixUnitaire),
        date: Date.now(),
        note: achat.note || "",
        fournisseur: achat.fournisseur || ""
    }
    
    try {
        // 1. Sauvegarder l'achat
        const achatAjoute = await ajouterElement(MAGASINS.ACHATS, nouvelAchat)
        
        // 2. Mettre à jour le produit (stock + prix moyen)
        await mettreAJourPrixMoyen(
            achat.produitId, 
            achat.quantite, 
            prixUnitaire
        )
        
        return achatAjoute
        
    } catch (erreur) {
        console.error("Erreur lors de l'ajout de l'achat:", erreur)
        throw new Error("Impossible d'ajouter l'achat")
    }
}

/**
 * Calcule le total des achats pour une période
 * @param {number} debut - Timestamp de début
 * @param {number} fin - Timestamp de fin
 * @returns {Promise<Object>} Résumé des achats
 */
export async function getResumeAchats(debut, fin) {
    try {
        const tousLesAchats = await recupererTousLesAchats()
        
        const achatsPeriode = tousLesAchats.filter(achat => 
            achat.date >= debut && achat.date <= fin
        )
        
        const montantTotal = achatsPeriode.reduce(
            (somme, achat) => somme + (Number(achat.montantTotal) || 0), 
            0
        )
        
        const quantiteTotale = achatsPeriode.reduce(
            (somme, achat) => somme + (Number(achat.quantite) || 0), 
            0
        )
        
        return {
            montantTotal,
            quantiteTotale,
            nombreAchats: achatsPeriode.length,
            achats: achatsPeriode
        }
        
    } catch (erreur) {
        console.error("Erreur lors du calcul du résumé:", erreur)
        return {
            montantTotal: 0,
            quantiteTotale: 0,
            nombreAchats: 0,
            achats: []
        }
    }
}

/**
 * Récupère les achats du jour
 * @returns {Promise<Object>} Résumé des achats du jour
 */
export async function getAchatsDuJour() {
    const aujourdHui = new Date()
    aujourdHui.setHours(0, 0, 0, 0)
    
    const demain = new Date(aujourdHui)
    demain.setDate(demain.getDate() + 1)
    
    return getResumeAchats(aujourdHui.getTime(), demain.getTime())
}

// FONCTION UTILITAIRE

function genererId() {
    return crypto.randomUUID()
}