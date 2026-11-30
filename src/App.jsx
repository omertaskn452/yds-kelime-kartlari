import { useEffect, useState } from 'react'
import { collections, findCollection } from './lib/collections.js'
import { load, save } from './lib/storage.js'
import Home from './components/Home.jsx'
import Study from './components/Study.jsx'

function readHistoryId() {
  return window.history.state?.collection ?? null
}

export default function App() {
  const [activeId, setActiveId] = useState(readHistoryId)
  const [lastResults, setLastResults] = useState(() => load('lastResults', {}))

  // The phone "back" gesture returns to the collection list
  // instead of closing the page.
  useEffect(() => {
    const onPop = () => setActiveId(readHistoryId())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  function open(id) {
    window.history.pushState({ collection: id }, '')
    setActiveId(id)
    window.scrollTo(0, 0)
  }

  function close() {
    if (readHistoryId()) window.history.back()
    else setActiveId(null)
  }

  function recordResult(collectionId, result) {
    setLastResults(prev => {
      const next = { ...prev, [collectionId]: result }
      save('lastResults', next)
      return next
    })
  }

  const active = activeId ? findCollection(activeId) : null

  if (active) {
    return (
      <Study
        key={active.id}
        collection={active}
        onExit={close}
        onFinish={result => recordResult(active.id, result)}
      />
    )
  }

  return <Home collections={collections} lastResults={lastResults} onSelect={open} />
}
