'use client'

import { useState } from 'react'
import Link from 'next/link'

const faqs = [
  {
    q: 'Qual a diferença entre a Dumah e uma agência comum?',
    a: 'Agências entregam peças. A Dumah entrega sistema. Começamos pelo diagnóstico, definimos estratégia, implementamos tecnologia (CRM, IA, automações) e executamos com foco em resultado mensurável. Não vendemos posts — vendemos crescimento.',
  },
  {
    q: 'Preciso contratar todos os serviços?',
    a: 'Não. O diagnóstico inicial define quais pilares fazem sentido para o seu momento. Você pode começar por um e escalar conforme os resultados aparecem. Nunca vendemos o que não faz sentido para o seu negócio agora.',
  },
  {
    q: 'Quanto tempo leva para ver resultados?',
    a: 'Depende do ponto de partida e dos pilares contratados. Resultados em tráfego e leads podem aparecer nas primeiras semanas. Posicionamento e autoridade são construções de médio prazo. Somos transparentes sobre timelines desde o diagnóstico — nada de promessa vaga.',
  },
  {
    q: 'A Dumah atende apenas em Natal?',
    a: 'Não. Nosso modelo de operação é digital-first. Atendemos profissionais e empresas em todo o Brasil com a mesma qualidade e proximidade. Clientes em São Paulo, Rio de Janeiro e outras capitais já operam com o Método Dumah.',
  },
  {
    q: 'Com quais tipos de negócio vocês trabalham?',
    a: 'Profissionais liberais (médicos, advogados, dentistas, nutricionistas, psicólogos, fisioterapeutas) e pequenas e médias empresas que já faturam e querem escalar com método. Se você leva seu negócio a sério, a Dumah é para você.',
  },
  {
    q: 'Vocês trabalham com contratos e nota fiscal?',
    a: 'Sim. Todo projeto tem contrato formal com escopo, prazos e valores definidos. Emitimos nota fiscal para todos os serviços. Transparência faz parte do nosso método.',
  },
]

export default function FAQClient() {
  const [openIdx, setOpenIdx] = useState(null)

  function toggle(i) {
    setOpenIdx((prev) => (prev === i ? null : i))
  }

  return (
    <div className="faq__layout">
      <div className="faq__left reveal">
        <span className="section-label">FAQ</span>
        <h2>Ainda tem<br />dúvidas?</h2>
        <p>As respostas mais honestas que você vai encontrar sobre marketing digital.</p>
        <a href="/#cta" className="btn btn--blue">Falar com a equipe</a>
      </div>

      <div className="faq__list">
        {faqs.map((item, i) => (
          <div className="faq-item reveal" key={i}>
            <button
              className="faq-q"
              aria-expanded={openIdx === i}
              onClick={() => toggle(i)}
            >
              <span>{item.q}</span>
              <span className="faq-icon"><i className="fa-solid fa-plus"></i></span>
            </button>
            <div className={`faq-a${openIdx === i ? ' open' : ''}`}>
              <p>{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
