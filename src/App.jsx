import { useCallback, useEffect, useState } from 'react'
import { bundledCollections, byId } from './lib/collections.js'
import { load, save } from './lib/storage.js'
import { errorText, getToken, loadCollections } from './lib/github.js'
import Home from './components/Home.jsx'
import Study from './components/Study.jsx'
import Manage from './components/Manage.jsx'
import NewCollection from './components/NewCollection.jsx'
import Settings from './components/Settings.jsx'
import Notes from './components/Notes.jsx'
import Toast from './components/Toast.jsx'
import { findNote } from './notes/index.js'

const HOME = { name: 'home' }

function readView() {
  const v = window.history.state?.view
  return v && typeof v.name === 'string' ? v : HOME
}

export default function App() {
  const [view, setView] = useState(readView)
  const [collections, setCollections] = useState(bundledCollections)
  const [token, setToken] = useState(getToken)
  const [sync, setSync] = useState({ state: 'local' })
  const [toast, setToast] = useState(null)
  const [lastResults, setLastResults] = useState(() => load('lastResults', {}))

  // The phone "back" gesture moves between screens instead of closing the page.
  useEffect(() => {
    const onPop = () => setView(readView())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // With a token, always show the latest files from GitHub. The files built
  // into the page can be a few minutes old after an edit.
  const refresh = useCallback(async () => {
    if (!token) {
      setSync({ state: 'local' })
      return
    }
    setSync({ state: 'loading' })
    try {
      setCollections(await loadCollections(token))
      setSync({ state: 'ok' })
    } catch (e) {
      setSync({ state: 'error', message: errorText(e) })
    }
  }, [token])

  useEffect(() => {
    refresh()
  }, [refresh])

  function go(next) {
    window.history.pushState({ view: next }, '')
    setView(next)
    window.scrollTo(0, 0)
  }

  function replace(next) {
    window.history.replaceState({ view: next }, '')
    setView(next)
    window.scrollTo(0, 0)
  }

  function back() {
    if (window.history.state?.view) window.history.back()
    else setView(HOME)
  }

  const notify = useCallback((text, tone = 'ok') => {
    setToast({ text, tone, key: Date.now() })
  }, [])
  const hideToast = useCallback(() => setToast(null), [])

  function upsertCollection(col) {
    setCollections(prev => [...prev.filter(c => c.id !== col.id), col].sort(byId))
  }

  function removeCollection(id) {
    setCollections(prev => prev.filter(c => c.id !== id))
  }

  function changeToken(next) {
    setToken(next)
    if (!next) setCollections(bundledCollections)
  }

  function recordResult(collectionId, result) {
    setLastResults(prev => {
      const next = { ...prev, [collectionId]: result }
      save('lastResults', next)
      return next
    })
  }

  const active = view.id ? collections.find(c => c.id === view.id) : null
  const note = view.name === 'notes' ? findNote(view.id) : null
  let screen

  if (note) {
    screen = <Notes key={note.id} note={note} onBack={back} />
  } else if (view.name === 'study' && active && active.words.length > 0) {
    screen = (
      <Study
        key={active.id}
        collection={active}
        onExit={back}
        onFinish={result => recordResult(active.id, result)}
      />
    )
  } else if (view.name === 'manage' && active) {
    screen = (
      <Manage
        key={active.id}
        collection={active}
        token={token}
        onBack={back}
        onStudy={() => go({ name: 'study', id: active.id })}
        onChanged={upsertCollection}
        onDeleted={() => {
          removeCollection(active.id)
          back()
        }}
        onOpenSettings={() => go({ name: 'settings' })}
        notify={notify}
      />
    )
  } else if (view.name === 'new') {
    screen = (
      <NewCollection
        token={token}
        existingIds={collections.map(c => c.id)}
        onBack={back}
        onCreated={col => {
          upsertCollection(col)
          replace({ name: 'manage', id: col.id })
        }}
        onOpenSettings={() => go({ name: 'settings' })}
        notify={notify}
      />
    )
  } else if (view.name === 'settings') {
    screen = <Settings token={token} onTokenChange={changeToken} onBack={back} notify={notify} />
  } else {
    screen = (
      <Home
        collections={collections}
        lastResults={lastResults}
        sync={sync}
        onRefresh={refresh}
        onStudy={id => go({ name: 'study', id })}
        onManage={id => go({ name: 'manage', id })}
        onNew={() => go({ name: 'new' })}
        onSettings={() => go({ name: 'settings' })}
        onNote={id => go({ name: 'notes', id })}
      />
    )
  }

  return (
    <>
      {screen}
      <Toast toast={toast} onDone={hideToast} />
    </>
  )
}
