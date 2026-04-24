// src/pages/Products.jsx
import React, { useState } from 'react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Modal from '../components/common/Modal'
import ProductList from '../components/products/ProductList'
import ProductForm from '../components/products/ProductForm'
import { useProducts } from '../hooks/useProducts'
import '../styles/pages/products.css'

function Products() {
    const { produits, ajouterProduit, modifierProduit, supprimerProduit } = useProducts()
    const [modalOuverte, setModalOuverte] = useState(false)
    const [produitEdit, setProduitEdit] = useState(null)
    const [form, setForm] = useState({ nom: '', prixVente: '', stockActuel: 0 })
    const [recherche, setRecherche] = useState('')
    
    const produitsFiltres = produits.filter(p =>
        p.nom.toLowerCase().includes(recherche.toLowerCase())
    )
    
    function handleSubmit(e) {
        e.preventDefault()
        if (produitEdit) {
            modifierProduit(produitEdit.id, {
                nom: form.nom,
                prixVente: parseFloat(form.prixVente),
                stockActuel: parseInt(form.stockActuel)
            })
        } else {
            ajouterProduit(form)
        }
        setModalOuverte(false)
        setProduitEdit(null)
        setForm({ nom: '', prixVente: '', stockActuel: 0 })
    }
    
    function openEditModal(produit) {
        setProduitEdit(produit)
        setForm({
            nom: form.nom,
            prixVente: produit.prixVente,
            stockActuel: produit.stockActuel
        })
        setModalOuverte(true)
    }
    
    function formatFCFA(montant) {
        return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
    }
    
    return (
        <div>
            <div className="page-header">
                <h1>Produits</h1>
                <Button onClick={() => setModalOuverte(true)} className="btn-primary">+ Nouveau produit</Button>
            </div>
            
            <Card>
                <Input
                    placeholder="Rechercher un produit..."
                    value={recherche}
                    onChange={(e) => setRecherche(e.target.value)}
                />
            </Card>
            
            <div style={{ marginTop: '24px' }}>
                <ProductList
                    produits={produitsFiltres}
                    onEdit={openEditModal}
                    onDelete={supprimerProduit}
                    formatFCFA={formatFCFA}
                />
            </div>
            
            <Modal
                estOuverte={modalOuverte}
                surFermeture={() => {
                    setModalOuverte(false)
                    setProduitEdit(null)
                    setForm({ nom: '', prixVente: '', stockActuel: 0 })
                }}
                titre={produitEdit ? "Modifier le produit" : "Nouveau produit"}
            >
                <ProductForm
                    form={form}
                    setForm={setForm}
                    onSubmit={handleSubmit}
                    onCancel={() => setModalOuverte(false)}
                    isEditing={!!produitEdit}
                />
            </Modal>
        </div>
    )
}

export default Products