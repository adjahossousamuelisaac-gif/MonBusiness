import React from 'react'
import Card from '../common/Card'

function RecentActivity({ dernieresVentes, formatDate, formatFCFA }) {
    return (
        <Card titre="Dernières ventes" icon="📋" variant="primary">
            {dernieresVentes.length === 0 ? (
                <p className="no-data">Aucune vente enregistrée</p>
            ) : (
                <table className="tableau">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Produit</th>
                            <th>Quantité</th>
                            <th>Montant</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dernieresVentes.map(v => (
                            <tr key={v.id}>
                                <td>{formatDate(v.date)}</td>
                                <td>{v.produitNom}</td>
                                <td>{v.quantite}</td>
                                <td>{formatFCFA(v.montantTotal)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </Card>
    )
}

export default RecentActivity
