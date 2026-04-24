import React from 'react'
import Card from '../common/Card'

function SalesStats({ totalVentes, beneficeTotal, formatFCFA }) {
    return (
        <div className="grid grid-2">
            <Card>
                <div className="stat-card">
                    <div className="stat-label">Total des ventes</div>
                    <div className="stat-value">{formatFCFA(totalVentes)}</div>
                </div>
            </Card>
            <Card>
                <div className="stat-card">
                    <div className="stat-label">Bénéfice total</div>
                    <div className="stat-value">{formatFCFA(beneficeTotal)}</div>
                </div>
            </Card>
        </div>
    )
}

export default SalesStats