import React from 'react'
import Card from '../common/Card'

function DashboardStats({ totalVentes, beneficeTotal, nombreProduits, valeurStock, formatFCFA }) {
    return (
        <div className="grid grid-4">
            <Card icon="💰" variant="success">
                <div className="stat-card">
                    <div className="stat-label">Ventes totales</div>
                    <div className="stat-value">{formatFCFA(totalVentes)}</div>
                </div>
            </Card>
            <Card icon="📈" variant="primary">
                <div className="stat-card">
                    <div className="stat-label">Bénéfice total</div>
                    <div className="stat-value">{formatFCFA(beneficeTotal)}</div>
                </div>
            </Card>
            <Card icon="📦" variant="info">
                <div className="stat-card">
                    <div className="stat-label">Produits en stock</div>
                    <div className="stat-value">{nombreProduits}</div>
                </div>
            </Card>
            <Card icon="💎" variant="warning">
                <div className="stat-card">
                    <div className="stat-label">Valeur du stock</div>
                    <div className="stat-value">{formatFCFA(valeurStock)}</div>
                </div>
            </Card>
        </div>
    )
}

export default DashboardStats
