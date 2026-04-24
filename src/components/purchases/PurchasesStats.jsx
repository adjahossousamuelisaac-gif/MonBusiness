import React from 'react'
import Card from '../common/Card'

function PurchasesStats({ totalAchats, formatFCFA }) {
    return (
        <Card>
            <div className="stat-card">
                <div className="stat-label">Total des achats</div>
                <div className="stat-value">{formatFCFA(totalAchats)}</div>
            </div>
        </Card>
    )
}

export default PurchasesStats