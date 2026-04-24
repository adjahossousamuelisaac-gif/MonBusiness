import React, { useState, useEffect } from 'react'
import Input from '../common/Input'
import Button from '../common/Button'

function PurchaseForm({ form, setForm, produits, onSubmit, onCancel, erreur }) {
    const [produitSelectionne, setProduitSelectionne] = useState(null)

    useEffect(() => {
        const produit = produits.find(p => p.id === form.produitId)
        setProduitSelectionne(produit)
    }, [form.produitId, produits])

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const calculateUnitPrice = () => {
        if (form.quantite && form.montantTotal) {
            const unitPrice = parseFloat(form.montantTotal) / parseInt(form.quantite)
            return unitPrice.toFixed(2)
        }
        return ''
    }

    return (
        <form onSubmit={onSubmit} className="purchase-form">
            <div className="form-group">
                <label htmlFor="produitId">Produit</label>
                <select
                    id="produitId"
                    name="produitId"
                    value={form.produitId}
                    onChange={handleChange}
                    required
                    className="form-select"
                >
                    <option value="">Sélectionner un produit</option>
                    {produits.map(produit => (
                        <option key={produit.id} value={produit.id}>
                            {produit.nom} (Prix moyen: {formatFCFA(produit.prixMoyenPondere)})
                        </option>
                    ))}
                </select>
            </div>

            <Input
                label="Quantité"
                name="quantite"
                type="number"
                min="1"
                value={form.quantite}
                onChange={handleChange}
                required
            />

            <Input
                label="Montant total (FCFA)"
                name="montantTotal"
                type="number"
                step="0.01"
                value={form.montantTotal}
                onChange={handleChange}
                required
            />

            {form.quantite && form.montantTotal && (
                <div className="price-info">
                    Prix unitaire calculé: {formatFCFA(calculateUnitPrice())}
                </div>
            )}

            <Input
                label="Fournisseur (optionnel)"
                name="fournisseur"
                value={form.fournisseur}
                onChange={handleChange}
            />

            {erreur && <div className="error-message">{erreur}</div>}

            <div className="form-actions">
                <Button type="submit" className="btn-primary">
                    Enregistrer l'achat
                </Button>
                <Button type="button" onClick={onCancel} className="btn-secondary">
                    Annuler
                </Button>
            </div>
        </form>
    )
}

function formatFCFA(montant) {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
}

export default PurchaseForm
