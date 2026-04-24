import React from 'react'
import '../../styles/components/button.css'

function Button({ 
    onClick = () => {}, 
    children, 
    variant = "primary", 
    type = "button", 
    desactive = false,
    chargement = false,
    className = ""
}) {
    // Classes CSS dynamiques
    const classes = [
        'btn',
        `btn-${variant}`,
        desactive ? 'btn-desactive' : '',
        chargement ? 'btn-chargement' : '',
        className
    ].filter(Boolean).join(' ')
    
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={desactive || chargement}
            className={classes}
        >
            {chargement ? (
                <>
                    <span className="btn-spinner"></span>
                    <span>Chargement...</span>
                </>
            ) : (
                children
            )}
        </button>
    )
}

export default Button