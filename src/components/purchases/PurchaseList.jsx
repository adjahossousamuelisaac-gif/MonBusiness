import React from 'react'
import Card from '../common/Card'

function PurchaseList({ achats, formatDate, formatFCFA }) {
    if (achats.length === 0) {
        return <p className="no-purchases">Aucun achat enregistré.</p>
    }

    return (
        <Card titre="Historique des achats">
            <table className="tableau">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Produit</th>
                        <th>Quantité</th>
                        <th>Montant</th>
                        <th>Prix unitaire</th>
                        <th>Fournisseur</th>
                    </tr>
                </thead>
                <tbody>
                    {achats.map(achat => (
                        <tr key={achat.id}>
                            <td>{formatDate(achat.date)}</td>
                            <td>{achat.produitNom}</td>
                            <td>{achat.quantite}</td>
                            <td>{formatFCFA(achat.montantTotal)}</td>
                            <td>{formatFCFA(achat.prixUnitaire)}</td>
                            <td>{achat.fournisseur || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    )
}

export default PurchaseList
