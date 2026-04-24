// src/pages/Sales.jsx
import React, { useState } from 'react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import SalesStats from '../components/sales/SalesStats'
import SaleForm from '../components/sales/SaleForm'
import SaleList from '../components/sales/SaleList'
import { useSales } from '../hooks/useSales'
import { useProducts } from '../hooks/useProducts'
import '../styles/pages/sales.css'

function Sales() {
    const { ventes, totalVentes, beneficeTotal, ajouterVente } = useSales()
    const { produits } = useProducts()
    const [modalOuverte, setModalOuverte] = useState(false)
    const [form, setForm] = useState({ produitId: '', quantite: 1, montantTotal: '', client: '' })
    const [erreur, setErreur] = useState('')
    
    async function handleSubmit(e) {
        e.preventDefault()
        setErreur('')
        try {
            await ajouterVente(form)
            setModalOuverte(false)
            setForm({ produitId: '', quantite: 1, montantTotal: '', client: '' })
        } catch (err) {
            setErreur(err.message)
        }
    }
    
    function formatDate(timestamp) {
        return new Date(timestamp).toLocaleDateString('fr-FR')
    }
    
    function formatFCFA(montant) {
        return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
    }
    
    return (
        <div>
            <div className="page-header">
                <h1>Ventes</h1>
                <Button onClick={() => setModalOuverte(true)} className="btn-primary">+ Nouvelle vente</Button>
            </div>
            
            <SalesStats 
                totalVentes={totalVentes}
                beneficeTotal={beneficeTotal}
                formatFCFA={formatFCFA}
            />
            
            <div style={{ marginTop: '24px' }}>
                <SaleList 
                    ventes={[...ventes].reverse()}
                    formatDate={formatDate}
                    formatFCFA={formatFCFA}
                />
            </div>
            
            <Modal
                estOuverte={modalOuverte}
                surFermeture={() => setModalOuverte(false)}
                titre="Nouvelle vente"
            >
                <SaleForm
                    form={form}
                    setForm={setForm}
                    produits={produits}
                    onSubmit={handleSubmit}
                    onCancel={() => setModalOuverte(false)}
                    erreur={erreur}
                />
            </Modal>
        </div>
    )
}

export default Sales