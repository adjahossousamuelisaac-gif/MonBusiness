import { 
    MAGASINS, 
    getAllItems, 
    ajouterElement, 
    mettreAJourElement, 
    supprimerElement,
    getItemsParIndex 
} from './storageService'
import { recupererAchatsParProduit } from './purchaseService'
import { recupererVentesParProduit } from './saleService'

export async function peutSupprimerProduit(id) {
    const achats = await recupererAchatsParProduit(id)
    const ventes = await recupererVentesParProduit(id)
    
    // On ne peut supprimer que si pas d'historique
    return achats.length === 0 && ventes.length === 0
}

// FONCTIONS PRINCIPALES

export async function recupererTousLesProduits() {
    try {
        const produits = await getAllItems(MAGASINS.PRODUITS)
        
        // Nettoyage automatique des données corrompues créées avant le correctif 
        // Ex: stockActuel = "10-15" au lieu de -5
        let needsUpdate = false;
        
        for (let produit of produits) {
            if (typeof produit.stockActuel === 'string' && Number.isNaN(Number(produit.stockActuel))) {
                try {
                    // Ne garder que les chiffres et les signes mathématiques
                    const mathString = produit.stockActuel.replace(/[^-()\d/*+.]/g, '');
                    if (mathString) {
                        const calculated = new Function('return ' + mathString)();
                        produit.stockActuel = Number(calculated) || 0;
                    } else {
                        produit.stockActuel = 0;
                    }
                    await mettreAJourElement(MAGASINS.PRODUITS, produit);
                } catch (e) {
                    produit.stockActuel = 0;
                    await mettreAJourElement(MAGASINS.PRODUITS, produit);
                }
            } else if (typeof produit.stockActuel === 'string') {
                // S'il s'agit d'une chaîne purement numérique comme "10"
                produit.stockActuel = Number(produit.stockActuel) || 0;
                await mettreAJourElement(MAGASINS.PRODUITS, produit);
            }
        }
        
        // Trier par date de création (les plus récents d'abord)
        return produits.sort((a, b) => b.dateCreation - a.dateCreation)
    } catch (erreur) {
        console.error("Erreur lors de la récupération des produits:", erreur)
        return []
    }
}

/**
 * Récupère un produit par son id
 * @param {string} id - L'id du produit
 * @returns {Promise<Object|null>} Le produit ou null si non trouvé
 */
export async function recupererProduitParId(id) {
    try {
        const tousLesProduits = await recupererTousLesProduits()
        return tousLesProduits.find(produit => produit.id === id) || null
    } catch (erreur) {
        console.error("Erreur lors de la récupération du produit:", erreur)
        return null
    }
}

/**
 * Ajoute un nouveau produit
 * @param {Object} produit - Le produit à ajouter (sans id)
 * @returns {Promise<Object>} Le produit ajouté avec son id
 */
export async function ajouterProduit(produit) {
    // Validation des données
    if (!produit.nom || produit.nom.trim() === "") {
        throw new Error("Le nom du produit est obligatoire")
    }
    
    if (!produit.prixVente || produit.prixVente <= 0) {
        throw new Error("Le prix de vente doit être supérieur à 0")
    }
    
    // Préparation du produit avec toutes ses propriétés
    const nouveauProduit = {
        id: genererId(),                    // Fonction à créer ou utiliser crypto.randomUUID()
        nom: produit.nom.trim(),
        prixVente: Number(produit.prixVente),
        stockActuel: Number(produit.stockActuel || 0),
        prixMoyenPondere: Number(produit.prixMoyenPondere || 0),                // Sera mis à jour lors des achats
        dateCreation: Date.now(),
        dateModification: Date.now()
    }
    
    try {
        const produitAjoute = await ajouterElement(MAGASINS.PRODUITS, nouveauProduit)
        return produitAjoute
    } catch (erreur) {
        console.error("Erreur lors de l'ajout du produit:", erreur)
        throw new Error("Impossible d'ajouter le produit")
    }
}

/**
 * Modifie un produit existant
 * @param {string} id - L'id du produit à modifier
 * @param {Object} nouvellesValeurs - Les nouvelles valeurs
 * @returns {Promise<Object>} Le produit modifié
 */
export async function modifierProduit(id, nouvellesValeurs) {
    try {
        // Récupérer le produit existant
        const produitExistant = await recupererProduitParId(id)
        
        if (!produitExistant) {
            throw new Error("Produit non trouvé")
        }
        
        // Fusionner les anciennes et nouvelles valeurs
        const produitModifie = {
            ...produitExistant,
            ...nouvellesValeurs,
            id: id,                         // On garde l'id original
            dateModification: Date.now()
        }
        
        // Sauvegarder
        const resultat = await mettreAJourElement(MAGASINS.PRODUITS, produitModifie)
        return resultat
        
    } catch (erreur) {
        console.error("Erreur lors de la modification:", erreur)
        throw new Error("Impossible de modifier le produit")
    }
}

/**
 * Supprime un produit
 * ATTENTION: Vérifier d'abord qu'il n'a pas d'achats/ventes associés
 * @param {string} id - L'id du produit à supprimer
 * @returns {Promise<boolean>} True si supprimé, false sinon
 */
export async function supprimerProduit(id) {
    try {
        // ICI : Tu pourras ajouter une vérification
        // Vérifier si le produit a des achats ou ventes
        // Si oui, demander confirmation ou bloquer la suppression
        
        await supprimerElement(MAGASINS.PRODUITS, id)
        return true
        
    } catch (erreur) {
        console.error("Erreur lors de la suppression:", erreur)
        return false
    }
}

/**
 * Met à jour le stock après une vente ou un achat
 * @param {string} id - L'id du produit
 * @param {number} quantiteChange - Quantité ajoutée (+) ou retirée (-)
 * @returns {Promise<Object>} Le produit mis à jour
 */
export async function mettreAJourStock(id, quantiteChange) {
    try {
        const produit = await recupererProduitParId(id)
        
        if (!produit) {
            throw new Error("Produit non trouvé")
        }
        
        const nouveauStock = Number(produit.stockActuel) + Number(quantiteChange)
        
        if (nouveauStock < 0) {
            throw new Error("Stock insuffisant")
        }
        
        const produitMisAJour = {
            ...produit,
            stockActuel: nouveauStock,
            dateModification: Date.now()
        }
        
        const resultat = await mettreAJourElement(MAGASINS.PRODUITS, produitMisAJour)
        return resultat
        
    } catch (erreur) {
        console.error("Erreur lors de la mise à jour du stock:", erreur)
        throw erreur
    }
}

/**
 * Met à jour le prix moyen pondéré après un achat
 * @param {string} id - L'id du produit
 * @param {number} nouvelleQuantite - Quantité achetée
 * @param {number} nouveauPrixUnitaire - Prix unitaire de l'achat
 * @returns {Promise<Object>} Le produit mis à jour
 */
export async function mettreAJourPrixMoyen(id, nouvelleQuantite, nouveauPrixUnitaire) {
    try {
        const produit = await recupererProduitParId(id)
        
        if (!produit) {
            throw new Error("Produit non trouvé")
        }
        
        // Calcul du nouveau prix moyen pondéré
        let nouveauPrixMoyen = nouveauPrixUnitaire
        
        if (produit.stockActuel > 0 && produit.prixMoyenPondere > 0) {
            const valeurStockActuel = produit.stockActuel * produit.prixMoyenPondere
            const valeurNouvelAchat = nouvelleQuantite * nouveauPrixUnitaire
            const quantiteTotale = Number(produit.stockActuel) + Number(nouvelleQuantite)
            
            nouveauPrixMoyen = (valeurStockActuel + valeurNouvelAchat) / quantiteTotale
        }
        
        const produitMisAJour = {
            ...produit,
            prixMoyenPondere: Math.round(nouveauPrixMoyen), // Arrondi à l'entier
            stockActuel: Number(produit.stockActuel) + Number(nouvelleQuantite),
            dateModification: Date.now()
        }
        
        const resultat = await mettreAJourElement(MAGASINS.PRODUITS, produitMisAJour)
        return resultat
        
    } catch (erreur) {
        console.error("Erreur lors de la mise à jour du prix moyen:", erreur)
        throw erreur
    }
}

/**
 * Recherche des produits par nom (recherche partielle)
 * @param {string} texteRecherche - Le texte à rechercher
 * @returns {Promise<Array>} Liste des produits correspondants
 */
export async function rechercherProduitsParNom(texteRecherche) {
    try {
        const tousLesProduits = await recupererTousLesProduits()
        
        if (!texteRecherche || texteRecherche.trim() === "") {
            return tousLesProduits
        }
        
        const texteMinuscule = texteRecherche.toLowerCase().trim()
        
        return tousLesProduits.filter(produit => 
            produit.nom.toLowerCase().includes(texteMinuscule)
        )
        
    } catch (erreur) {
        console.error("Erreur lors de la recherche:", erreur)
        return []
    }
}

// FONCTION UTILITAIRE POUR GÉNÉRER UN ID

function genererId() {
    // Utilise l'API native du navigateur
    return crypto.randomUUID()
    
    // Alternative si besoin de compatibilité:
    // return Date.now() + '-' + Math.random().toString(36).substr(2, 9)
}