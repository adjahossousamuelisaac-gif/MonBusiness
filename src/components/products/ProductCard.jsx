import React from 'react'
import Card from '../common/Card'
import Button from '../common/Button'

function ProductCard({ produit, onEdit, onDelete, formatFCFA }) {
    return (
        <Card>
            <div className="product-card">
                <h3>{produit.nom}</h3>
                <div className="product-info">
                    <p><strong>Prix de vente:</strong> {formatFCFA(produit.prixVente)}</p>
                    <p><strong>Stock actuel:</strong> {produit.stockActuel}</p>
                    <p><strong>Prix moyen pondéré:</strong> {formatFCFA(produit.prixMoyenPondere)}</p>
                </div>
                <div className="product-actions">
                    <Button onClick={() => onEdit(produit)} className="btn-secondary">Modifier</Button>
                    <Button onClick={() => onDelete(produit.id)} className="btn-danger">Supprimer</Button>
                </div>
            </div>
        </Card>
    )
}

export default ProductCard
