import React from 'react'
import '../../styles/components/form.css'

function Input({
    label = "",
    type = "text",
    value = "",
    onChange = () => {},
    erreur = "",
    placeholder = "",
    requis = false,
    desactive = false,
    className = "",
    name = "",
    ...props
}) {
    const id = `input-${Math.random().toString(36).substr(2, 9)}`
    
    return (
        <div className={`input-groupe ${className}`}>
            {label && (
                <label htmlFor={id} className="input-label">
                    {label}
                    {(requis || props.required) && <span className="input-requis">*</span>}
                </label>
            )}
            
            <input
                id={id}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={desactive}
                className={`input-champ ${erreur ? 'input-erreur' : ''}`}
                {...props}
            />
            
            {erreur && (
                <span className="input-message-erreur">{erreur}</span>
            )}
        </div>
    )
}

export default Input