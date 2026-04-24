import { 
    MAGASINS, 
    getAllItems, 
    ajouterElement, 
    getItemsParIndex 
} from './storageService'

import { 
    recupererProduitParId, 
    mettreAJourStock 
} from './productService'

// FONCTIONS PRINCIPALES

/**
 * Récupère toutes les ventes
 * @returns {Promise<Array>} Liste de toutes les ventes
 */
export async function recupererToutesLesVentes() {
    try {
        const ventes = await getAllItems(MAGASINS.VENTES)
        // Trier par date (les plus récentes d'abord)
        return ventes.sort((a, b) => b.date - a.date)
    } catch (erreur) {
        console.error("Erreur lors de la récupération des ventes:", erreur)
        return []
    }
}

/**
 * Récupère les ventes d'un produit spécifique
 * @param {string} produitId - L'id du produit
 * @returns {Promise<Array>} Liste des ventes pour ce produit
 */
export async function recupererVentesParProduit(produitId) {
    try {
        const ventes = await getItemsParIndex(
            MAGASINS.VENTES, 
            "parProduit", 
            produitId
        )
        return ventes.sort((a, b) => b.date - a.date)
    } catch (erreur) {
        console.error("Erreur lors de la récupération des ventes par produit:", erreur)
        return []
    }
}

/**
 * Ajoute une nouvelle vente
 * C'est le cœur du fichier : il met à jour le produit automatiquement
 * @param {Object} vente - La vente à ajouter (sans id)
 * @returns {Promise<Object>} La vente ajoutée
 */
export async function ajouterVente(vente) {
    // Validation des données
    if (!vente.produitId) {
        throw new Error("L'id du produit est obligatoire")
    }
    
    if (!vente.quantite || vente.quantite <= 0) {
        throw new Error("La quantité doit être supérieure à 0")
    }
    
    if (!vente.montantTotal || vente.montantTotal <= 0) {
        throw new Error("Le montant total doit être supérieur à 0")
    }
    
    // Vérifier que le produit existe
    const produit = await recupererProduitParId(vente.produitId)
    if (!produit) {
        throw new Error("Produit non trouvé")
    }
    
    // Vérifier le stock disponible
    if (produit.stockActuel < vente.quantite) {
        throw new Error(`Stock insuffisant. Il reste ${produit.stockActuel} unités`)
    }
    
    // Calculer le prix unitaire de vente
    const prixUnitaireVente = vente.montantTotal / vente.quantite
    
    // Calculer le bénéfice
    const benefice = vente.quantite * (prixUnitaireVente - produit.prixMoyenPondere)
    
    // Préparer la vente
    const nouvelleVente = {
        id: genererId(),
        produitId: vente.produitId,
        quantite: Number(vente.quantite),
        montantTotal: Number(vente.montantTotal),
        prixUnitaire: Math.round(prixUnitaireVente),
        benefice: Math.round(benefice),
        date: Date.now(),
        client: vente.client || "",
        note: vente.note || ""
    }
    
    try {
        // 1. Sauvegarder la vente
        const venteAjoutee = await ajouterElement(MAGASINS.VENTES, nouvelleVente)
        
        // 2. Diminuer le stock du produit
        await mettreAJourStock(vente.produitId, -vente.quantite)
        
        return venteAjoutee
        
    } catch (erreur) {
        console.error("Erreur lors de l'ajout de la vente:", erreur)
        throw new Error("Impossible d'ajouter la vente")
    }
}

/**
 * Calcule le total des ventes pour une période
 * @param {number} debut - Timestamp de début
 * @param {number} fin - Timestamp de fin
 * @returns {Promise<Object>} Résumé des ventes
 */
export async function getResumeVentes(debut, fin) {
    try {
        const toutesLesVentes = await recupererToutesLesVentes()
        
        const ventesPeriode = toutesLesVentes.filter(vente => 
            vente.date >= debut && vente.date <= fin
        )
        
        const montantTotal = ventesPeriode.reduce(
            (somme, vente) => somme + (Number(vente.montantTotal) || 0), 
            0
        )
        
        const beneficeTotal = ventesPeriode.reduce(
            (somme, vente) => somme + (Number(vente.benefice) || 0), 
            0
        )
        
        const quantiteTotale = ventesPeriode.reduce(
            (somme, vente) => somme + (Number(vente.quantite) || 0), 
            0
        )
        
        return {
            montantTotal,
            beneficeTotal,
            quantiteTotale,
            nombreVentes: ventesPeriode.length,
            ventes: ventesPeriode
        }
        
    } catch (erreur) {
        console.error("Erreur lors du calcul du résumé:", erreur)
        return {
            montantTotal: 0,
            beneficeTotal: 0,
            quantiteTotale: 0,
            nombreVentes: 0,
            ventes: []
        }
    }
}

/**
 * Récupère les ventes du jour
 * @returns {Promise<Object>} Résumé des ventes du jour
 */
export async function getVentesDuJour() {
    const aujourdHui = new Date()
    aujourdHui.setHours(0, 0, 0, 0)
    
    const demain = new Date(aujourdHui)
    demain.setDate(demain.getDate() + 1)
    
    return getResumeVentes(aujourdHui.getTime(), demain.getTime())
}

// FONCTION UTILITAIRE

function genererId() {
    return crypto.randomUUID()
}