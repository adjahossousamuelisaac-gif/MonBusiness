<<<<<<< HEAD
# 📁 Structure complète du projet

monbusiness/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   └── Modal.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Layout.jsx
│   │   ├── products/
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductForm.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── purchases/
│   │   │   ├── PurchaseList.jsx
│   │   │   └── PurchaseForm.jsx
│   │   ├── sales/
│   │   │   ├── SaleList.jsx
│   │   │   └── SaleForm.jsx
│   │   └── dashboard/
│   │       ├── DashboardStats.jsx
│   │       └── RecentActivity.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Products.jsx
│   │   ├── Purchases.jsx
│   │   ├── Sales.jsx
│   │   └── Reports.jsx
│   ├── services/
│   │   ├── storageService.js    # Gestion IndexedDB/localStorage
│   │   ├── productService.js
│   │   ├── purchaseService.js
│   │   └── saleService.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useProducts.js
│   ├── utils/
│   │   ├── calculations.js       # Prix moyen pondéré, bénéfices
│   │   ├── formatters.js         # Format FCFA, dates
│   │   └── validators.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── components/
│   │   │   ├── button.css
│   │   │   ├── card.css
│   │   │   ├── form.css
│   │   │   └── modal.css
│   │   └── pages/
│   │       ├── dashboard.css
│   │       ├── products.css
│   │       └── sales.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── package.json
└── README.md


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# MonBusiness
MonBusiness est une application web de gestion de stock et de ventes destinée aux petits commerçants en Côte d'Ivoire et en Afrique de l'Ouest.
>>>>>>> f4f4f97f84d98bc057433901f16dcbc481ebdc49
