import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

function arrondir (montant) {
  return Math.round(montant * 100) / 100
}

export function calculerFacture (articles, options = {}) {
  const { code, express = false } = options

  const sousTotal = arrondir(calculerTotal(articles))
  const apresRemise = code === undefined
    ? sousTotal
    : arrondir(appliquerCodePromo(sousTotal, code))
  const frais = calculerFrais(apresRemise, express)
  const total = arrondir(apresRemise + frais)

  return { sousTotal, apresRemise, frais, total }
}
