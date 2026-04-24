import React from 'react'
import './Navbar.css'

function Navbar({ currentPage, onPageChange }) {
    const menuItems = [
        {
            id: 'dashboard',
            label: 'Tableau de bord',
            icon: '📊'
        },
        {
            id: 'produits',
            label: 'Produits',
            icon: '📦'
        },
        {
            id: 'ventes',
            label: 'Ventes',
            icon: '💰'
        },
        {
            id: 'achats',
            label: 'Achats',
            icon: '📥'
        },
        {
            id: 'rapports',
            label: 'Rapports',
            icon: '📈'
        }
    ]

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <h1>
                    <span className="brand-icon">🏪</span>
                    MonBusiness
                </h1>
                <p className="brand-subtitle">Gestion intelligente</p>
            </div>

            <div className="navbar-menu">
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        className={`navbar-item ${currentPage === item.id ? 'active' : ''}`}
                        onClick={() => onPageChange(item.id)}
                    >
                        <span className="navbar-icon">{item.icon}</span>
                        <span className="navbar-label">{item.label}</span>
                    </button>
                ))}
            </div>


        </nav>
    )
}

export default Navbar