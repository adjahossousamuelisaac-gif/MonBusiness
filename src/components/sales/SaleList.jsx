import React from 'react'
import Card from '../common/Card'

function SaleList({ ventes, formatDate, formatFCFA }) {
    if (ventes.length === 0) {
        return <p className="no-sales">Aucune vente enregistrée.</p>
    }

    return (
        <Card titre="Historique des ventes">
            <table className="tableau">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Produit</th>
                        <th>Quantité</th>
                        <th>Montant</th>
                        <th>Client</th>
                        <th>Bénéfice</th>
                    </tr>
                </thead>
                <tbody>
                    {ventes.map(vente => (
                        <tr key={vente.id}>
                            <td>{formatDate(vente.date)}</td>
                            <td>{vente.produitNom}</td>
                            <td>{vente.quantite}</td>
                            <td>{formatFCFA(vente.montantTotal)}</td>
                            <td>{vente.client || '-'}</td>
                            <td>{formatFCFA(vente.benefice)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    )
}

export default SaleList
