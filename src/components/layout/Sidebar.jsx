import React from 'react'

function Sidebar({ currentPage, onPageChange }) {
    const menuItems = [
        {
            id: 'dashboard',
            label: 'Tableau de bord',
            icon: '📊',
            description: 'Vue d\'ensemble'
        },
        {
            id: 'produits',
            label: 'Produits',
            icon: '📦',
            description: 'Gestion inventaire'
        },
        {
            id: 'ventes',
            label: 'Ventes',
            icon: '💰',
            description: 'Transactions'
        },
        {
            id: 'achats',
            label: 'Achats',
            icon: '📥',
            description: 'Approvisionnement'
        },
        {
            id: 'rapports',
            label: 'Rapports',
            icon: '📈',
            description: 'Analyses & stats'
        }
    ]

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>
                    <span className="brand-icon">🏪</span>
                    MonBusiness
                </h2>
                <p className="brand-subtitle">Gestion intelligente</p>
            </div>
            <nav className="sidebar-nav">
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        className={`sidebar-item ${currentPage === item.id ? 'active' : ''}`}
                        onClick={() => onPageChange(item.id)}
                    >
                        <span className="sidebar-icon">{item.icon}</span>
                        <div className="sidebar-content">
                            <span className="sidebar-label">{item.label}</span>
                            <span className="sidebar-description">{item.description}</span>
                        </div>
                    </button>
                ))}
            </nav>
            <div className="sidebar-footer">
                <div className="sidebar-stats">
                    <div className="stat-item">
                        <span className="stat-icon">📊</span>
                        <span className="stat-text">Version 2.0</span>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
