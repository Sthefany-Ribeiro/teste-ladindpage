import { localizacao, avaliacoes } from '../../data/content'
import './Localizacao.css'

function Localizacao() {
  const enderecoCodificado = encodeURIComponent(localizacao.enderecoCompleto)
  const mapaSrc = `https://www.google.com/maps?q=${enderecoCodificado}&output=embed`
  const linkComoChegar = `https://www.google.com/maps/dir/?api=1&destination=${enderecoCodificado}`

  return (
    <section id="localizacao" className="localizacao">
      <div className="localizacao__info">
        <span className="localizacao__eyebrow">Onde estamos</span>
        <h2 className="localizacao__nome">{localizacao.nome}</h2>

        <p className="localizacao__endereco">
          {localizacao.endereco}
          <br />
          {localizacao.cidadeCep}
        </p>

        <div className="localizacao__horarios">
          {localizacao.horarios.map((item) => (
            <p key={item.dias} className="localizacao__horario-linha">
              <span>{item.dias}</span>
              <span>{item.horario}</span>
            </p>
          ))}
        </div>

        <div className="localizacao__acoes">
          
           <a href={linkComoChegar}
            target="_blank"
            rel="noopener noreferrer"
            className="localizacao__botao localizacao__botao--primario"
          >
            Como chegar
          </a>
          
           <a href="https://wa.me/5584991255856"
            target="_blank"
            rel="noopener noreferrer"
            className="localizacao__botao localizacao__botao--whatsapp"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>

      <div className="localizacao__mapa">
        <iframe
          title={`Mapa de localização do ${localizacao.nome}`}
          src={mapaSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}

export default Localizacao