import React, { useState } from 'react'
import Card from '../components/common/Card'
import Modal from '../components/common/Modal'
import { useSales } from '../hooks/useSales'
import { useProducts } from '../hooks/useProducts'
import { usePurchases } from '../hooks/usePurchases'

function Reports() {
    const [activeReport, setActiveReport] = useState(null)
    
    const { ventes, totalVentes, beneficeTotal } = useSales()
    const { produits } = useProducts()
    const { achats, totalAchats } = usePurchases()

    function formatDate(timestamp) {
        return new Date(timestamp).toLocaleDateString('fr-FR')
    }
    
    function formatFCFA(montant) {
        return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
    }

    // Calculs pour les bénéfices par produit
    const beneficesParProduit = produits.map(produit => {
        const ventesDuProduit = ventes.filter(v => v.produitId === produit.id)
        const quantiteVendue = ventesDuProduit.reduce((sum, v) => sum + (Number(v.quantite) || 0), 0)
        const chiffreAffaire = ventesDuProduit.reduce((sum, v) => sum + (Number(v.montantTotal) || 0), 0)
        const beneficeGénéré = ventesDuProduit.reduce((sum, v) => sum + (Number(v.benefice) || 0), 0)
        
        return {
            ...produit,
            quantiteVendue,
            chiffreAffaire,
            beneficeGénéré
        }
    }).sort((a, b) => b.beneficeGénéré - a.beneficeGénéré) // Trier du plus rentable au moins rentable

    // Calculs pour l'état du stock
    const valeurTotaleStock = produits.reduce((sum, p) => sum + ((Number(p.stockActuel)||0) * (Number(p.prixMoyenPondere)||0)), 0)

    const renderReportContent = () => {
        switch (activeReport) {
            case 'sales':
                return (
                    <div>
                        <div className="grid grid-2" style={{ marginBottom: '20px' }}>
                            <Card variant="success">
                                <div className="stat-label">Chiffre d'affaires total</div>
                                <div className="stat-value">{formatFCFA(totalVentes)}</div>
                            </Card>
                            <Card variant="primary">
                                <div className="stat-label">Bénéfice total</div>
                                <div className="stat-value">{formatFCFA(beneficeTotal)}</div>
                            </Card>
                        </div>
                        <table className="tableau">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Produit</th>
                                    <th>Quantité</th>
                                    <th>Montant</th>
                                    <th>Bénéfice</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...ventes].sort((a,b)=>b.date-a.date).map(v => (
                                    <tr key={v.id}>
                                        <td>{formatDate(v.date)}</td>
                                        <td>{v.produitNom}</td>
                                        <td>{v.quantite}</td>
                                        <td>{formatFCFA(v.montantTotal)}</td>
                                        <td style={{ color: 'var(--success-color)', fontWeight: 'bold' }}>+{formatFCFA(v.benefice)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )
            case 'profit':
                return (
                    <div>
                        <table className="tableau">
                            <thead>
                                <tr>
                                    <th>Produit</th>
                                    <th>Qté Vendue</th>
                                    <th>Chiffre d'Affaires</th>
                                    <th>Bénéfice Dégagé</th>
                                </tr>
                            </thead>
                            <tbody>
                                {beneficesParProduit.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.nom}</td>
                                        <td>{p.quantiteVendue}</td>
                                        <td>{formatFCFA(p.chiffreAffaire)}</td>
                                        <td style={{ fontWeight: 'bold', color: p.beneficeGénéré > 0 ? 'var(--success-color)' : 'inherit' }}>
                                            {formatFCFA(p.beneficeGénéré)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )
            case 'stock':
                return (
                    <div>
                        <div style={{ marginBottom: '20px' }}>
                            <Card variant="warning">
                                <div className="stat-label">Valeur totale immobilisée</div>
                                <div className="stat-value">{formatFCFA(valeurTotaleStock)}</div>
                            </Card>
                        </div>
                        <table className="tableau">
                            <thead>
                                <tr>
                                    <th>Produit</th>
                                    <th>Stock Actuel</th>
                                    <th>Prix Moyen</th>
                                    <th>Valeur Totale</th>
                                </tr>
                            </thead>
                            <tbody>
                                {produits.map(p => {
                                    const valeur = (Number(p.stockActuel)||0) * (Number(p.prixMoyenPondere)||0);
                                    let color = 'inherit';
                                    if (p.stockActuel === 0) color = 'var(--danger-color)';
                                    else if (p.stockActuel < 5) color = 'var(--warning-color)';
                                    
                                    return (
                                        <tr key={p.id}>
                                            <td style={{ color }}>
                                                {p.nom} {p.stockActuel === 0 && "(Rupture)"}
                                            </td>
                                            <td style={{ color, fontWeight: p.stockActuel < 5 ? 'bold' : 'normal' }}>
                                                {p.stockActuel}
                                            </td>
                                            <td>{formatFCFA(p.prixMoyenPondere)}</td>
                                            <td>{formatFCFA(valeur)}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )
            case 'purchases':
                return (
                    <div>
                        <div style={{ marginBottom: '20px' }}>
                            <Card variant="danger">
                                <div className="stat-label">Total des dépenses d'achat</div>
                                <div className="stat-value">{formatFCFA(totalAchats)}</div>
                            </Card>
                        </div>
                        <table className="tableau">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Produit</th>
                                    <th>Fournisseur</th>
                                    <th>Quantité</th>
                                    <th>Montant Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...achats].sort((a,b)=>b.date-a.date).map(a => (
                                    <tr key={a.id}>
                                        <td>{formatDate(a.date)}</td>
                                        <td>{a.produitNom}</td>
                                        <td>{a.fournisseur || '-'}</td>
                                        <td>{a.quantite}</td>
                                        <td style={{ color: 'var(--danger-color)', fontWeight: 'bold' }}>-{formatFCFA(a.montantTotal)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )
            default:
                return null
        }
    }

    const getModalTitle = () => {
        switch (activeReport) {
            case 'sales': return "Rapport détaillé des ventes"
            case 'profit': return "Analyse de rentabilité par produit"
            case 'stock': return "Inventaire détaillé et immobilisation"
            case 'purchases': return "Historique et dépenses réapprovisionnement"
            default: return ""
        }
    }

    return (
        <div>
            <h1>Rapports</h1>
            <div className="grid grid-2">
                <Card titre="📊 Rapport de ventes">
                    <p>Générer un rapport global et chronologique des ventes.</p>
                    <button className="btn btn-primary" onClick={() => setActiveReport('sales')}>Générer</button>
                </Card>
                <Card titre="📈 Analyse des bénéfices">
                    <p>Analyser et classer les bénéfices générés par chaque produit.</p>
                    <button className="btn btn-primary" onClick={() => setActiveReport('profit')}>Analyser</button>
                </Card>
                <Card titre="📦 État du stock">
                    <p>Rapport sur l'état actuel de l'inventaire et les valeurs immobilisées.</p>
                    <button className="btn btn-primary" onClick={() => setActiveReport('stock')}>Voir</button>
                </Card>
                <Card titre="💰 Historique des achats">
                    <p>Consulter toutes les dépenses liées aux fournisseurs et approvisionnements.</p>
                    <button className="btn btn-primary" onClick={() => setActiveReport('purchases')}>Consulter</button>
                </Card>
            </div>

            <Modal 
                estOuverte={!!activeReport} 
                surFermeture={() => setActiveReport(null)}
                titre={getModalTitle()}
            >
                <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '10px' }}>
                    {renderReportContent()}
                </div>
            </Modal>
        </div>
    )
}

export default Reports
