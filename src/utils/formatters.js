// src/utils/formatters.js

export function formatFCFA(montant) {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
}

export function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('fr-FR')
}

export function formatDateTime(timestamp) {
    return new Date(timestamp).toLocaleString('fr-FR')
}

export function formatNumber(number) {
    return new Intl.NumberFormat('fr-FR').format(number)
}

export function formatPercentage(value) {
    return `${value.toFixed(2)}%`
}
