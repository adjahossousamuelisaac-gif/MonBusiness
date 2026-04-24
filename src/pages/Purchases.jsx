// src/pages/Purchases.jsx
import React, { useState } from 'react'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import PurchasesStats from '../components/purchases/PurchasesStats'
import PurchaseForm from '../components/purchases/PurchaseForm'
import PurchaseList from '../components/purchases/PurchaseList'
import { usePurchases } from '../hooks/usePurchases'
import { useProducts } from '../hooks/useProducts'

function Purchases() {
    const { achats, totalAchats, ajouterAchat } = usePurchases()
    const { produits } = useProducts()
    const [modalOuverte, setModalOuverte] = useState(false)
    const [form, setForm] = useState({ produitId: '', quantite: 1, montantTotal: '', fournisseur: '' })
    const [erreur, setErreur] = useState('')
    
    function handleSubmit(e) {
        e.preventDefault()
        setErreur('')
        try {
            ajouterAchat(form)
            setModalOuverte(false)
            setForm({ produitId: '', quantite: 1, montantTotal: '', fournisseur: '' })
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
                <h1>Achats</h1>
                <Button onClick={() => setModalOuverte(true)} className="btn-primary">+ Nouvel achat</Button>
            </div>
            
            <PurchasesStats 
                totalAchats={totalAchats}
                formatFCFA={formatFCFA}
            />
            
            <div style={{ marginTop: '24px' }}>
                <PurchaseList 
                    achats={[...achats].reverse()}
                    formatDate={formatDate}
                    formatFCFA={formatFCFA}
                />
            </div>
            
            <Modal
                estOuverte={modalOuverte}
                surFermeture={() => setModalOuverte(false)}
                titre="Nouvel achat"
            >
                <PurchaseForm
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

export default Purchases