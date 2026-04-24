import React from 'react'
import DashboardStats from '../components/dashboard/DashboardStats'
import RecentActivity from '../components/dashboard/RecentActivity'
import Card from '../components/common/Card'
import { useProducts } from '../hooks/useProducts'
import { useSales } from '../hooks/useSales'
import '../styles/pages/dashboard.css'

function Dashboard() {
    const { produits } = useProducts()
    const { ventes, totalVentes, beneficeTotal } = useSales()
    
    const produitsFaibleStock = produits.filter(p => p.stockActuel > 0 && p.stockActuel < 5)
    const produitsRupture = produits.filter(p => p.stockActuel === 0)
    const valeurStock = produits.reduce((sum, p) => {
        const stock = Number(p.stockActuel) || 0
        const prix = Number(p.prixMoyenPondere) || 0
        return sum + (stock * prix)
    }, 0)
    
    const dernieresVentes = [...ventes].sort((a, b) => b.date - a.date).slice(0, 5)
    
    function formatDate(timestamp) {
        return new Date(timestamp).toLocaleDateString('fr-FR')
    }
    
    function formatFCFA(montant) {
        return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
    }
    
    return (
        <div>
            <h1>Tableau de bord</h1>
            
            <DashboardStats 
                totalVentes={totalVentes}
                beneficeTotal={beneficeTotal}
                nombreProduits={produits.length}
                valeurStock={valeurStock}
                formatFCFA={formatFCFA}
            />
            
            {(produitsRupture.length > 0 || produitsFaibleStock.length > 0) && (
                <Card titre="Alertes stock" icon="⚠️" variant="warning" style={{ marginTop: '24px' }}>
                    {produitsRupture.map(p => (
                        <div key={p.id} className="alerte-stock alerte-stock-rupture">
                            🔴 Rupture : {p.nom}
                        </div>
                    ))}
                    {produitsFaibleStock.map(p => (
                        <div key={p.id} className="alerte-stock alerte-stock-faible">
                            🟠 Stock faible : {p.nom} (il reste {p.stockActuel})
                        </div>
                    ))}
                </Card>
            )}
            
            <div style={{ marginTop: '24px' }}>
                <RecentActivity 
                    dernieresVentes={dernieresVentes}
                    formatDate={formatDate}
                    formatFCFA={formatFCFA}
                />
            </div>
        </div>
    )
}

export default Dashboard