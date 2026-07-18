import { sobre } from '../../data/content'
import './SobreOStudio.css'

function SobreOStudio() {
  return (
    <section id="sobre" className="sobre">
      <span className="sobre__eyebrow">{sobre.eyebrow}</span>
      <h2 className="sobre__headline">{sobre.headline}</h2>

      <div className="sobre__pontos">
        {sobre.pontos.map((ponto) => (
          <div key={ponto.numero} className="sobre-ponto">
            <span className="sobre-ponto__numero">{ponto.numero}</span>
            <p className="sobre-ponto__texto">{ponto.texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SobreOStudio