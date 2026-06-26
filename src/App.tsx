import type { JSX } from 'solid-js'
import Footer from './components/Footer'
import Header from './components/Header'

function App(props: { children?: JSX.Element }) {

  return (
    <>
      <Header />
      <main class='wrapper'>
        {props.children}
      </main>
      <Footer />
    </>
  )
}

export default App
