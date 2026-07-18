import { galeria } from '../../data/content'
import './Galeria.css'

function Galeria() {
  return (
    <section id="galeria" className="galeria">
      <div className="galeria__header">
        <span className="galeria__eyebrow">Galeria</span>
        <h2 className="galeria__title">Um pouco do nosso trabalho</h2>
      </div>

      <div className="galeria__grid">
        {galeria.map((item) => (
          <div key={item.id} className="galeria-item">
            <span>[{item.legenda.toUpperCase()}]</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Galeria