import { Star } from 'lucide-react'
import { avaliacoes } from '../../data/content'
import GoogleIcon from './GoogleIcon'
import './Avaliacoes.css'

const coresAvatar = ['#8A5A3B', '#C9A15C', '#6B4429']

function Estrelas({ quantidade }) {
  return (
    <div className="estrelas" aria-label={`${quantidade} de 5 estrelas`}>
      {Array.from({ length: quantidade }).map((_, i) => (
        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  )
}

function Avaliacoes() {
  return (
    <section id="avaliacoes" className="avaliacoes">
      <div className="avaliacoes__header">
        <div>
          <span className="avaliacoes__eyebrow">Avaliações</span>
          <h2 className="avaliacoes__title">O que dizem sobre a gente</h2>
        </div>

        <div className="avaliacoes__nota-bloco">
          <div className="avaliacoes__nota-pill">
            <GoogleIcon size={16} />
            <Estrelas quantidade={avaliacoes.totalEstrelas} />
            <span className="avaliacoes__nota-numero">
              {avaliacoes.notaGeral.toFixed(1)}
            </span>
            <span className="avaliacoes__nota-total">
              no Google ({avaliacoes.totalAvaliacoes})
            </span>
          </div>

          
         <a href={avaliacoes.linkGoogle}
            target="_blank"
            rel="noopener noreferrer"
            className="avaliacoes__link"
          >
            Ver todas as avaliações →
          </a>
        </div>
      </div>

      <div className="avaliacoes__grid">
        {avaliacoes.depoimentos.map((dep, index) => (
          <div key={dep.id} className="avaliacao-card">
            <span className="avaliacao-card__selo">
              <GoogleIcon size={18} />
            </span>

            <div className="avaliacao-card__header">
              <span
                className="avaliacao-card__avatar"
                style={{ backgroundColor: coresAvatar[index % coresAvatar.length] }}
              >
                {dep.nome.charAt(0)}
              </span>
              <div>
                <span className="avaliacao-card__nome">{dep.nome}</span>
                <Estrelas quantidade={5} />
              </div>
            </div>

            <p className="avaliacao-card__texto">{dep.texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Avaliacoes