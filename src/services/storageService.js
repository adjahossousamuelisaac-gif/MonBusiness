const DB_NAME = "MonBusiness"
const DB_VERSION = 1 

//les différentes tables (magasins d'objet)
const MAGASINS = {
    PRODUITS: "produits",
    ACHATS: "achats",
    VENTES: "ventes"
}

// FONCTION D'INITIALISATION 
/**
 *Ouvre ou créé la base de données
 * @returns {Promise} *la base de données ouverte
 */
function initialiserBase(){
    return new Promise((resoudre, rejeter) =>{
        const demande = indexedDB.open(DB_NAME, DB_VERSION)
        // en cas d'erreur
        demande.onerror = () => {
            rejeter(demande.onerror)
        }

        // succès - la base est ouverte
        demande.onsuccess = () => {
            resoudre(demande.result)
        }

        // Première fois ou changement de version - on crée les structure
        demande.onupgradeneeded = (evenement) => {
            const base = evenement.target.result

            //-----TABLE PRODUITS--------
            if (!base.objectStoreNames.contains(MAGASINS.PRODUITS)){
                const magasinProduits = base.createObjectStore(MAGASINS.PRODUITS, {keyPath: "id"})
                //Index pour chercher par nom
                magasinProduits.createIndex("parNom", "nom", { unique: false})
                //Index pour trier par date
                magasinProduits.createIndex("parDateCreation", "dateCreation", { unique: false})
            }

            //-----TABLE ACHATS--------
            if (!base.objectStoreNames.contains(MAGASINS.ACHATS)){
                const magasinAchats = base.createObjectStore(MAGASINS.ACHATS, {keyPath: "id"})
                //Index pour chercher par nom
                magasinAchats.createIndex("parNom", "nom", { unique: false})
                //Index pour trier par date
                magasinAchats.createIndex("parDateCreation", "dateCreation", { unique: false})
            }

            //-----TABLE VENTES--------
            if (!base.objectStoreNames.contains(MAGASINS.VENTES)){
                const magasinVentes = base.createObjectStore(MAGASINS.VENTES, {keyPath: "id"})
                //Index pour chercher par nom
                magasinVentes.createIndex("parNom", "nom", { unique: false})
                //Index pour trier par date
                magasinVentes.createIndex("parDateCreation", "dateCreation", { unique: false})
            }
        }
    })
}

//FONCTIONS GENERIQUES (pour tous les magasins)
/**
 * recupère tous les éléments d'un magasins
 * @param {string} nomMagasin -le nom du magasin (produits, achats, ventes)
 * @returns {Promise<Array>} la liste des éléments
 */
async function getAllItems(nomMagasin) {
    try {
        const base = await initialiserBase()
        return new Promise((resoudre, rejeter) => {
            const transaction = base.transaction([nomMagasin], "readonly")
            const magasin = transaction.objectStore(nomMagasin)
            const demande = magasin.getAll()

            demande.onsuccess = () => {
                resoudre(demande.result || [])
            }
            demande.onerror = () => {
                rejeter(demande.error)
            }
        })
    } catch (erreur) {
        console.error("Erreur lors de la récupération:", erreur)
        return []
    }
}

/**
 * ajouter un nouvel élément dans un magasin
 * @param {string} nomMagasin - le nom du magasin
 * @param {Object} element - l'élément a ajouter ( doit avoir un id)
 * @returns {Promise<Object>} - l'élément ajouter
 */
async function ajouterElement(nomMagasin, element) {
    const base = await initialiserBase()
    return new Promise((resoudre, rejeter) => {
        const transaction = base.transaction([nomMagasin], "readwrite")
        const magasin = transaction.objectStore(nomMagasin)
        const demande = magasin.add(element)

        demande.onsuccess = () => {
            resoudre(element)
        }
        demande.onerror = () => {
            rejeter(demande.error)
        }
    })
}

/**
 * met a jour un élément existant
 * @param {string} nomMagasin - le nom du magasin
 * @param {Object} element - l'élément avec ses nouvelles valeurs
 * @returns {Promise<Object>} - l'élément mis à jour
 */
async function mettreAJourElement(nomMagasin, element) {
    const base = await initialiserBase()
    return new Promise((resoudre, rejeter) => {
        const transaction = base.transaction([nomMagasin], "readwrite")
        const magasin = transaction.objectStore(nomMagasin)
        const demande = magasin.put(element)

        demande.onsuccess = () => {
            resoudre(element)
        }
        demande.onerror = () => {
            rejeter(demande.error)
        }
    })
}

/**
 * supprime un element par son id
 * @param {string} nomMagasin - le nom du magasin
 * @param {string|number} idElement - l'id de l'élément a supprimer
 * @returns {Promise<void>}
 */
async function supprimerElement(nomMagasin, idElement) {
    const base = await initialiserBase()
    return new Promise((resoudre, rejeter) => {
        const transaction = base.transaction([nomMagasin], "readwrite")
        const magasin = transaction.objectStore(nomMagasin)
        const demande = magasin.delete(idElement)

        demande.onsuccess = () => {
            resoudre()
        }
        demande.onerror = () => {
            rejeter(demande.error)
        }
    })
}

/**
 * recupère tous les éléments d'un magasins selon un index
 * @param {string} nomMagasin - le nom du magasin
 * @param {string} nomIndex - le nom de l'index
 * @param {any} valeurIndex - la valeur à chercher
 * @returns {Promise<Array>} les éléments trouvés
 */
async function getItemsParIndex(nomMagasin, nomIndex, valeurIndex) {
    try {
        const base = await initialiserBase()
        return new Promise((resoudre, rejeter) => {
            const transaction = base.transaction([nomMagasin], "readonly")
            const magasin = transaction.objectStore(nomMagasin)
            const index = magasin.index(nomIndex)
            const demande = index.getAll(valeurIndex)

            demande.onsuccess = () => {
                resoudre(demande.result || [])
            }
            demande.onerror = () => {
                rejeter(demande.error)
            }
        })
    } catch (erreur) {
        console.error("Erreur lors de la recherche par index:", erreur)
        return []
    }
}

//EXPORTS (ce qui sera utilisable par les autres fichiers)
export {
    //constantes
    MAGASINS,

    //fonction principales
    initialiserBase,
    getAllItems,
    ajouterElement,
    mettreAJourElement,
    supprimerElement,
    getItemsParIndex
}