// src/utils/validators.js

export function validateProductForm(form) {
    const errors = {}
    
    if (!form.nom || form.nom.trim().length === 0) {
        errors.nom = 'Le nom du produit est requis'
    }
    
    if (!form.prixVente || form.prixVente <= 0) {
        errors.prixVente = 'Le prix de vente doit être positif'
    }
    
    if (!form.stockActuel || form.stockActuel < 0) {
        errors.stockActuel = 'Le stock doit être positif ou nul'
    }
    
    return errors
}

export function validateSaleForm(form) {
    const errors = {}
    
    if (!form.produitId) {
        errors.produitId = 'Veuillez sélectionner un produit'
    }
    
    if (!form.quantite || form.quantite <= 0) {
        errors.quantite = 'La quantité doit être positive'
    }
    
    if (!form.montantTotal || form.montantTotal <= 0) {
        errors.montantTotal = 'Le montant doit être positif'
    }
    
    return errors
}

export function validatePurchaseForm(form) {
    const errors = {}
    
    if (!form.produitId) {
        errors.produitId = 'Veuillez sélectionner un produit'
    }
    
    if (!form.quantite || form.quantite <= 0) {
        errors.quantite = 'La quantité doit être positive'
    }
    
    if (!form.montantTotal || form.montantTotal <= 0) {
        errors.montantTotal = 'Le montant doit être positif'
    }
    
    return errors
}

export function hasErrors(errors) {
    return Object.keys(errors).length > 0
}
