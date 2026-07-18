import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <p className="hero__brand">Studio K Natal</p>
        <span className="hero__eyebrow">Cabelos · Unhas · Depilação</span>

        <h1 className="hero__title">
          Autocuidado que valoriza você
        </h1>

        <p className="hero__description">
          No Studio K Natal, cada detalhe do seu atendimento é pensado
          para você se sentir bem cuidada, do início ao fim.
        </p>

        <div className="hero__actions">
          
           <a href="https://wa.me/5584991255856"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__cta hero__cta--primary"
            
          >
            Agendar pelo WhatsApp
          </a>
          <a href="#servicos" className="hero__cta hero__cta--secondary">
            Conhecer os serviços
          </a>
        </div>
      </div>

      <div className="hero__visual">
        {/* Placeholder — entra foto real do espaço/equipe quando o cliente fornecer */}
        <div className="hero__visual-placeholder">
          <span>[IMAGEM DE DESTAQUE]</span>
        </div>
      </div>
    </section>
  )
}

export default Hero