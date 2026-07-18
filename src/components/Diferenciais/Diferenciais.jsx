import { Sparkles, Heart, Home, Users } from 'lucide-react'
import { diferenciais } from '../../data/content'
import './Diferenciais.css'

const icones = { Sparkles, Heart, Home, Users }

function Diferenciais() {
  return (
    <section id="diferenciais" className="diferenciais">
      <div className="diferenciais__grid">
        {diferenciais.map((item) => {
          const Icone = icones[item.icone]
          return (
            <div key={item.id} className="diferencial-card">
              <span className="diferencial-card__icone">
                <Icone size={22} strokeWidth={1.75} />
              </span>
              <h3 className="diferencial-card__titulo">{item.titulo}</h3>
              <p className="diferencial-card__descricao">{item.descricao}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Diferenciais