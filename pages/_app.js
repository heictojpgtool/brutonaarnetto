import '../styles/globals.css'
import { LangProvider } from '../utils/langContext'

export default function App({ Component, pageProps }) {
  return (
    <LangProvider>
      <Component {...pageProps} />
    </LangProvider>
  )
}
