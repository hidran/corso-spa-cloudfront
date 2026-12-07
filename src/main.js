import './style.css'

const versione = 'Versione 1'

const prodotti = [
  { nome: 'Monitor 27 pollici', prezzo: 249 },
  { nome: 'Tastiera meccanica', prezzo: 89 },
  { nome: 'Mouse wireless', prezzo: 39 },
]

document.querySelector('#app').innerHTML = `
  <header>
    <h1>Negozio Corso</h1>
    <span class="versione">${versione}</span>
  </header>
  <ul>
    ${prodotti.map((p) => `<li>${p.nome} <strong>${p.prezzo} euro</strong></li>`).join('')}
  </ul>
`
