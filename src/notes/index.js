// The "Notlarım" pages. Each page lists its topics for the jump buttons at
// the top; `id` must match the id of a section on the page.
import Baglaclar from './Baglaclar.jsx'
import Tenseler from './Tenseler.jsx'
import Modallar from './Modallar.jsx'

export const NOTES = [
  {
    id: 'baglaclar',
    title: 'Bağlaçlar',
    desc: 'Zıtlık, neden, sonuç, koşul, ek ve amaç bağlaçları',
    Page: Baglaclar,
    topics: [
      { id: 'either-neither', label: 'Either / Neither' },
      { id: 'zitlik', label: 'Zıtlık' },
      { id: 'neden', label: 'Neden' },
      { id: 'sonuc', label: 'Sonuç' },
      { id: 'kosul', label: 'Koşul' },
      { id: 'ek', label: 'Ek' },
      { id: 'amac', label: 'Amaç' },
    ],
  },
  {
    id: 'tenseler',
    title: 'Tenseler',
    desc: 'Present Perfect, Simple Past, Past Perfect, Future Simple, Future Perfect',
    Page: Tenseler,
    topics: [
      { id: 'present-perfect', label: 'Present Perfect' },
      { id: 'simple-past', label: 'Simple Past' },
      { id: 'zaman-uyumu', label: 'Zaman uyumu' },
      { id: 'past-perfect', label: 'Past Perfect' },
      { id: 'future-simple', label: 'Future Simple' },
      { id: 'future-perfect', label: 'Future Perfect' },
      { id: 'by-the-time', label: 'By the time' },
      { id: 'since', label: 'Since' },
    ],
  },
  {
    id: 'modallar',
    title: 'Modallar',
    desc: 'Ability, possibility, obligation, advice, habits ve perfect modals',
    Page: Modallar,
    topics: [
      { id: 'ability', label: 'Ability' },
      { id: 'possibility', label: 'Possibility' },
      { id: 'obligation', label: 'Obligation' },
      { id: 'advice', label: 'Advice' },
      { id: 'habits', label: 'Habits' },
      { id: 'preferences', label: 'Preferences' },
      { id: 'expectation', label: 'Expectation' },
      { id: 'perfect-modals', label: 'Perfect Modals' },
    ],
  },
]

export const findNote = id => NOTES.find(n => n.id === id) || null
