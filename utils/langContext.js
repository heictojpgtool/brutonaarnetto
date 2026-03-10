import { createContext, useContext, useState, useEffect } from 'react'

export const LangContext = createContext({ lang: 'nl', setLang: () => {} })

export function useLang() {
  return useContext(LangContext)
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('nl')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('bnn_lang')
      if (stored && ['nl','en','de','fr','pl'].includes(stored)) {
        setLangState(stored)
      }
    } catch(e) {}
  }, [])

  function setLang(code) {
    setLangState(code)
    try { localStorage.setItem('bnn_lang', code) } catch(e) {}
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}
