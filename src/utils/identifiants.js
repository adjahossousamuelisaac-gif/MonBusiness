export function genererId() {
    return Date.now() + '-' + Math.random().toString(36).substr(2, 9)
}

//ou plus simple
export function genererIdSimple(){
    return crypto.randomUUID //intégré au navigateur
}