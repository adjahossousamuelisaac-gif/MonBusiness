import React from 'react'
import Input from '../common/Input'
import Button from '../common/Button'

function ProductForm({ form, setForm, onSubmit, onCancel, isEditing }) {
    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    return (
        <form onSubmit={onSubmit} className="product-form">
            <Input
                label="Nom du produit"
                name="nom"
                value={form.nom}
                onChange={handleChange}
                required
            />
            <Input
                label="Prix de vente"
                name="prixVente"
                type="number"
                step="0.01"
                value={form.prixVente}
                onChange={handleChange}
                required
            />
            <Input
                label="Stock actuel"
                name="stockActuel"
                type="number"
                value={form.stockActuel}
                onChange={handleChange}
                required
            />
            <div className="form-actions">
                <Button type="submit" className="btn-primary">
                    {isEditing ? 'Modifier' : 'Ajouter'}
                </Button>
                <Button type="button" onClick={onCancel} className="btn-secondary">
                    Annuler
                </Button>
            </div>
        </form>
    )
}

export default ProductForm
