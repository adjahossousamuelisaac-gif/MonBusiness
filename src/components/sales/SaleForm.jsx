import React, { useState, useEffect } from 'react'
import Input from '../common/Input'
import Button from '../common/Button'

function SaleForm({ form, setForm, produits, onSubmit, onCancel, erreur }) {
    const [produitSelectionne, setProduitSelectionne] = useState(null)

    useEffect(() => {
        const produit = produits.find(p => p.id === form.produitId)
        setProduitSelectionne(produit)
        if (produit) {
            setForm(prev => ({
                ...prev,
                montantTotal: (produit.prixVente * form.quantite).toFixed(2)
            }))
        }
    }, [form.produitId, form.quantite, produits, setForm])

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    return (
        <form onSubmit={onSubmit} className="sale-form">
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
                            {produit.nom} (Stock: {produit.stockActuel})
                        </option>
                    ))}
                </select>
            </div>

            <Input
                label="Quantité"
                name="quantite"
                type="number"
                min="1"
                max={produitSelectionne ? produitSelectionne.stockActuel : undefined}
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
                readOnly
            />

            <Input
                label="Client (optionnel)"
                name="client"
                value={form.client}
                onChange={handleChange}
            />

            {erreur && <div className="error-message">{erreur}</div>}

            <div className="form-actions">
                <Button type="submit" className="btn-primary">
                    Enregistrer la vente
                </Button>
                <Button type="button" onClick={onCancel} className="btn-secondary">
                    Annuler
                </Button>
            </div>
        </form>
    )
}

export default SaleForm
