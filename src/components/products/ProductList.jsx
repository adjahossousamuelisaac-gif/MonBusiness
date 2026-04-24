import React from 'react'
import ProductCard from './ProductCard'

function ProductList({ produits, onEdit, onDelete, formatFCFA }) {
    if (produits.length === 0) {
        return <p className="no-products">Aucun produit trouvé.</p>
    }

    return (
        <div className="product-list">
            {produits.map(produit => (
                <ProductCard
                    key={produit.id}
                    produit={produit}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    formatFCFA={formatFCFA}
                />
            ))}
        </div>
    )
}

export default ProductList
