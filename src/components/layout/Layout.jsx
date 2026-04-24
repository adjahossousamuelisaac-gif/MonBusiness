import React from 'react'
import Navbar from './Navbar'
import './Layout.css'

function Layout({ children, currentPage, onPageChange }) {
    return (
        <div className="layout">
            <Navbar currentPage={currentPage} onPageChange={onPageChange} />
            <main className="content">
                {children}
            </main>
        </div>
    )
}

export default Layout
