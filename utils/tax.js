export const RATES = {
  schijf1: 0.3697,
  schijf2: 0.4950,
  schijf1Max: 75518,
  ahkMax: 3362,
  ahkAfbouwStart: 24812,
  ahkAfbouwRate: 0.06095,
  arbeidMax: 5052,
  aow: 0.1790,
  ww: 0.0077,
  zvwRate: 0.0565,
  zvwMax: 71628,
  vakantie: 0.08,
  km: 0.23,
  transitieMax: 98000,
  zelfstandigenAftrek: 3750,
  mkbVrijstelling: 0.127,
}

export function fmt(n) {
  return new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.round(n))
}

export function fmtEur(n) { return '€\u00A0' + fmt(n) }

export function berekenNetto({ brutoMaand, leeftijd = 'normaal', expat = false, pensio = false }) {
  const jaar = brutoMaand * 12
  const belastbaar = expat ? jaar * 0.7 : jaar

  let lh = 0
  if (belastbaar <= RATES.schijf1Max) {
    lh = belastbaar * RATES.schijf1
  } else {
    lh = RATES.schijf1Max * RATES.schijf1 + (belastbaar - RATES.schijf1Max) * RATES.schijf2
  }

  let ahk = RATES.ahkMax
  if (belastbaar > RATES.ahkAfbouwStart) {
    ahk = Math.max(0, RATES.ahkMax - (belastbaar - RATES.ahkAfbouwStart) * RATES.ahkAfbouwRate)
  }

  let arbeid = 0
  if (belastbaar <= 11491) arbeid = belastbaar * 0.08425
  else if (belastbaar <= 24820) arbeid = 968 + (belastbaar - 11491) * 0.31433
  else if (belastbaar <= 39957) arbeid = RATES.arbeidMax
  else if (belastbaar <= 124935) arbeid = Math.max(0, RATES.arbeidMax - (belastbaar - 39957) * 0.05994)

  const nettoLh = Math.max(0, lh - ahk - arbeid)
  const aowJaar = leeftijd !== 'oud' ? jaar * RATES.aow : 0
  const wwJaar = jaar * RATES.ww
  const zvwJaar = Math.min(jaar, RATES.zvwMax) * RATES.zvwRate
  const pensioJaar = pensio ? jaar * 0.05 : 0
  const vakGeld = jaar * RATES.vakantie

  const totalInhouding = nettoLh + aowJaar + wwJaar + zvwJaar + pensioJaar
  const nettoJaar = jaar - totalInhouding
  const nettoMaand = nettoJaar / 12
  const effectief = (totalInhouding / jaar) * 100

  return {
    brutoMaand,
    brutoJaar: jaar,
    nettoMaand,
    nettoJaar,
    vakGeld,
    lhMaand: nettoLh / 12,
    aowMaand: aowJaar / 12,
    wwMaand: wwJaar / 12,
    zvwMaand: zvwJaar / 12,
    arbeidMaand: arbeid / 12,
    ahkMaand: ahk / 12,
    inhouding: totalInhouding / 12,
    effectief,
  }
}
