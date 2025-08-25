import "./App.css"; 
import Header from './componentes/Header'
import Card from './componentes/Card'
import Footer from './componentes/Footer'

import indiobombadoemo from "./assets/indiobombadoemo.jpg";

export default function App () {
  return(
    <div className="app-container">
      <Header/>

      <main className="main-content">
        <Card
          titulo="Site incrivel"
          imagem={indiobombadoemo}
        />
      </main>

      <Footer/>
    </div>
  )
}