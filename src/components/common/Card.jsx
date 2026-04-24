import React from 'react'
import '../../styles/components/card.css'

function Card({
    children,
    titre = "",
    padding = "md",
    className = "",
    variant = "default",
    hover = true,
    icon = ""
}) {
    const taillePadding = {
        sm: 'card-padding-sm',
        md: 'card-padding-md',
        lg: 'card-padding-lg'
    }

    const cardClasses = [
        'card',
        `card-${variant}`,
        taillePadding[padding],
        hover && 'card-hover',
        className
    ].filter(Boolean).join(' ')

    return (
        <div className={cardClasses}>
            {(titre || icon) && (
                <div className="card-header">
                    {icon && <span className="card-icon">{icon}</span>}
                    {titre && <h3 className="card-title">{titre}</h3>}
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </div>
    )
}

export default Card