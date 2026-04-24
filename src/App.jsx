import React, { useState } from 'react'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Sales from './pages/Sales'
import Purchases from './pages/Purchases'
import Reports from './pages/Reports'
import './styles/global.css'

function App() {
    const [pageActuelle, setPageActuelle] = useState('dashboard')
    
    const menu = [
        { id: 'dashboard', nom: '📊 Tableau de bord', component: Dashboard },
        { id: 'produits', nom: '📦 Produits', component: Products },
        { id: 'ventes', nom: '💰 Ventes', component: Sales },
        { id: 'achats', nom: '📥 Achats', component: Purchases },
        { id: 'rapports', nom: '📈 Rapports', component: Reports }
    ]
    
    const PageCourante = menu.find(p => p.id === pageActuelle)?.component || Dashboard
    
    return (
        <Layout currentPage={pageActuelle} onPageChange={setPageActuelle}>
            <div className="container">
                <PageCourante />
            </div>
        </Layout>
    )
}

export default App