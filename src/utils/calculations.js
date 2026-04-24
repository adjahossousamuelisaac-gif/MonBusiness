// src/utils/calculations.js

export function calculateProfit(sellingPrice, purchasePrice, quantity) {
    return (sellingPrice - purchasePrice) * quantity
}

export function calculateTotalValue(products) {
    return products.reduce((sum, product) => sum + (product.stockActuel * product.prixMoyenPondere), 0)
}

export function calculateAveragePurchasePrice(purchases, productId) {
    const productPurchases = purchases.filter(p => p.produitId === productId)
    if (productPurchases.length === 0) return 0
    
    const totalCost = productPurchases.reduce((sum, p) => sum + p.montantTotal, 0)
    const totalQuantity = productPurchases.reduce((sum, p) => sum + p.quantite, 0)
    
    return totalCost / totalQuantity
}

export function calculateStockAlerts(products) {
    const lowStock = products.filter(p => p.stockActuel > 0 && p.stockActuel < 5)
    const outOfStock = products.filter(p => p.stockActuel === 0)
    
    return { lowStock, outOfStock }
}

export function calculateSalesStats(sales) {
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.montantTotal, 0)
    const totalProfit = sales.reduce((sum, sale) => sum + sale.benefice, 0)
    const totalItems = sales.reduce((sum, sale) => sum + sale.quantite, 0)
    
    return { totalRevenue, totalProfit, totalItems }
}

export function calculatePurchaseStats(purchases) {
    const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.montantTotal, 0)
    const totalItems = purchases.reduce((sum, purchase) => sum + purchase.quantite, 0)
    
    return { totalSpent, totalItems }
}
