import { servicos } from '../../data/content'
import './Servicos.css'

function Servicos() {
  return (
    <section id="servicos" className="servicos">
      <div className="servicos__header">
        <span className="servicos__eyebrow">Nossos serviços</span>
        <h2 className="servicos__title">O que fazemos por você</h2>
      </div>

      <div className="servicos__grid">
        {servicos.map((servico) => (
          <div key={servico.id} className="servico-card">
            <h3 className="servico-card__title">{servico.titulo}</h3>
            <p className="servico-card__descricao">{servico.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Servicos