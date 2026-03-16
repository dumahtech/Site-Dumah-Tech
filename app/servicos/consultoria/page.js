import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Consultoria, Treinamentos e Palestras — Dumah Tech',
  description: 'Conhecimento aplicado que transforma equipes e negócios. Consultoria de marketing e negócios, treinamentos e palestras corporativas.',
}

export default function ConsultoriaPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--light" data-theme="light">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back sp-back--dark reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Capacitação &amp; Conhecimento</div>
              <h1 className="sp-hero__title reveal">Consultoria,<br />Treinamentos<br /><span className="sp-hero__accent">e Palestras</span></h1>
              <p className="sp-hero__sub reveal">Conhecimento aplicado que transforma equipes e negócios. Não vendemos teoria — entregamos metodologia prática que gera resultado imediato na operação.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost" style={{ color: 'var(--muted)', borderColor: 'var(--gray2)' }}>Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>SEBRAE</strong>
                  <span>credenciada</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>+50 anos</strong>
                  <span>experiência combinada</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>nacional</strong>
                  <span>atendimento</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <rect x="0" y="0" width="260" height="180" rx="6" fill="rgba(38,67,191,0.07)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d1"/>

                  <rect x="0" y="0" width="260" height="30" rx="6" fill="rgba(38,67,191,0.12)" stroke="#2643bf" strokeWidth="1"/>
                  <rect x="0" y="18" width="260" height="12" fill="rgba(38,67,191,0.12)"/>
                  <rect x="14" y="9" width="80" height="12" rx="2" fill="rgba(38,67,191,0.3)"/>
                  <text x="18" y="19" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#2643bf" opacity=".7">DIAGNÓSTICO ESTRATÉGICO</text>

                  <polyline points="20,150 55,130 90,118 125,98 160,80 195,64 230,50"
                    stroke="#2643bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="il-line" style={{D:'360',animationDelay:'.3s'}}/>

                  <polygon points="20,150 55,130 90,118 125,98 160,80 195,64 230,50 230,155 20,155"
                    fill="rgba(38,67,191,0.07)"/>

                  <line x1="20" y1="155" x2="240" y2="155" stroke="#2643bf" strokeWidth="1" strokeOpacity=".15"/>
                  <line x1="20" y1="120" x2="240" y2="120" stroke="#2643bf" strokeWidth="1" strokeOpacity=".08"/>
                  <line x1="20" y1="90"  x2="240" y2="90"  stroke="#2643bf" strokeWidth="1" strokeOpacity=".08"/>
                  <line x1="20" y1="60"  x2="240" y2="60"  stroke="#2643bf" strokeWidth="1" strokeOpacity=".08"/>

                  <circle cx="55"  cy="130" r="3" fill="#2643bf" opacity=".5" className="il-fade il-d2"/>
                  <circle cx="125" cy="98"  r="3" fill="#2643bf" opacity=".5" className="il-fade il-d3"/>
                  <circle cx="230" cy="50"  r="5" fill="#2643bf" className="il-fade il-d4"/>
                  <circle cx="230" cy="50"  r="9" stroke="#2643bf" strokeWidth="1" opacity=".2" style={{animation:'il-ping 2s ease-out infinite'}}/>

                  <text x="14" y="170" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".35">crescimento após implementação →</text>

                  <rect x="272" y="0" width="68" height="180" rx="6" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d2"/>
                  <text x="280" y="18" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="700" fill="#2643bf" opacity=".4" letterSpacing=".08em">PLANO</text>

                  <circle cx="283" cy="36" r="5" fill="rgba(38,67,191,0.2)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d3"/>
                  <text x="281" y="39" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf">✓</text>
                  <rect x="293" y="32" width="40" height="5" rx="2" fill="rgba(38,67,191,0.2)" className="il-fade il-d3"/>
                  <circle cx="283" cy="56" r="5" fill="rgba(38,67,191,0.2)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d3"/>
                  <text x="281" y="59" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf">✓</text>
                  <rect x="293" y="52" width="36" height="5" rx="2" fill="rgba(38,67,191,0.2)" className="il-fade il-d3"/>
                  <circle cx="283" cy="76" r="5" fill="rgba(38,67,191,0.2)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d4"/>
                  <text x="281" y="79" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf">✓</text>
                  <rect x="293" y="72" width="42" height="5" rx="2" fill="rgba(38,67,191,0.2)" className="il-fade il-d4"/>
                  <circle cx="283" cy="96" r="5" fill="rgba(38,67,191,0.12)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d4"/>
                  <rect x="293" y="92" width="38" height="5" rx="2" fill="rgba(38,67,191,0.1)" className="il-fade il-d4"/>
                  <circle cx="283" cy="116" r="5" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3" className="il-fade il-d5"/>
                  <rect x="293" y="112" width="34" height="5" rx="2" fill="rgba(38,67,191,0.08)" className="il-fade il-d5"/>
                  <rect x="278" y="150" width="58" height="22" rx="11" fill="#2643bf" opacity=".25" className="il-fade il-d5"/>
                  <text x="283" y="165" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#2643bf">SEBRAE ✓</text>

                  <rect x="0" y="196" width="82" height="60" rx="6" fill="rgba(38,67,191,0.07)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d4"/>
                  <text x="12" y="216" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".4" letterSpacing=".06em">EXP. COMB.</text>
                  <text x="12" y="240" fontFamily="Inter,sans-serif" fontSize="20" fontWeight="800" fill="#2643bf">+50</text>
                  <text x="12" y="252" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">anos</text>
                  <rect x="90" y="196" width="82" height="60" rx="6" fill="rgba(38,67,191,0.07)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d4"/>
                  <text x="102" y="216" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".4" letterSpacing=".06em">PROJETOS</text>
                  <text x="102" y="240" fontFamily="Inter,sans-serif" fontSize="20" fontWeight="800" fill="#2643bf">+60</text>
                  <text x="102" y="252" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">entregues</text>
                  <rect x="180" y="196" width="160" height="60" rx="6" fill="rgba(38,67,191,0.09)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="192" y="214" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".4" letterSpacing=".06em">MODALIDADES</text>
                  <text x="192" y="229" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".7">✓ Consultoria</text>
                  <text x="192" y="241" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".7">✓ Treinamento</text>
                  <text x="192" y="253" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".7">✓ Palestra</text>

                  <circle cx="315" cy="220" r="18" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="304" y="225" fontFamily="Inter,sans-serif" fontSize="12" fill="rgba(38,67,191,0.5)">mic</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-includes sp-includes--gray" data-theme="light">
        <div className="container">
          <div className="sp-includes__header">
            <span className="section-label reveal">O que está incluído</span>
            <h2 className="reveal">Consultoria, treinamento<br />ou palestra — personalizado para você.</h2>
            <p className="reveal">Cada entrega é customizada para o contexto, tamanho e momento do negócio. Sem conteúdo padrão de gaveta.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-lightbulb', name: 'Consultoria de Marketing', desc: 'Análise completa da presença digital e estratégia de marketing. Diagnóstico, plano de ação e acompanhamento da implementação — para profissionais e empresas que precisam de direção clara.' },
              { icon: 'fa-briefcase', name: 'Consultoria de Negócios', desc: 'Análise de modelo de negócio, processos, posicionamento e oportunidades de crescimento. Visão estratégica para decisões que impactam o médio e longo prazo.' },
              { icon: 'fa-chart-line', name: 'Consultoria de Vendas', desc: 'Diagnóstico do processo comercial, reestruturação do funil, definição de metas e acompanhamento dos resultados. Metodologia que gera previsibilidade no faturamento.' },
              { icon: 'fa-users-gear', name: 'Treinamento de CRM', desc: 'Capacitação completa no uso do Automate Flow ou de outros CRMs. Sua equipe aprende a usar o sistema na prática — com casos reais do seu segmento.' },
              { icon: 'fa-microphone', name: 'Palestra Corporativa', desc: 'Palestras sobre marketing digital, IA nos negócios, gestão de vendas e transformação digital. Conteúdo prático e aplicável, com exemplos reais do mercado atual.' },
              { icon: 'fa-chalkboard-user', name: 'Capacitação de Equipe', desc: 'Treinamentos customizados para equipes de marketing, vendas e atendimento. Formato presencial, online ou híbrido — adaptado ao tamanho e ao momento da equipe.' },
            ].map((item) => (
              <div className="sp-item reveal" key={item.name}>
                <div className="sp-item__icon"><i className={`fa-solid ${item.icon}`}></i></div>
                <div className="sp-item__name">{item.name}</div>
                <p className="sp-item__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-process sp-process--light" data-theme="light">
        <div className="container">
          <div className="sp-process__header">
            <span className="section-label reveal">Como funciona</span>
            <h2 className="reveal">Do diagnóstico ao follow-up.</h2>
            <p className="reveal">Processo que garante resultado real — não apenas entrega de conteúdo ou relatório.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Diagnóstico Prévio', desc: 'Entendemos o contexto, os desafios e os objetivos antes de qualquer proposta. O que entregamos é personalizado — não conteúdo padrão de gaveta.' },
              { n: '02', title: 'Proposta Customizada', desc: 'Proposta com escopo, formato, carga horária e cronograma definidos. Consultoria, treinamento ou palestra — cada um com sua estrutura específica.' },
              { n: '03', title: 'Execução & Facilitação', desc: 'Condução com foco em aplicabilidade. Usamos exemplos reais, cases do segmento e exercícios práticos para garantir absorção real do conteúdo.' },
              { n: '04', title: 'Follow-up & Suporte', desc: 'Acompanhamento pós-consultoria para garantir implementação e tirar dúvidas que surgem na prática. O objetivo é resultado, não apenas entrega.' },
            ].map((step) => (
              <div className="sp-step reveal" key={step.n}>
                <span className="sp-step__n">{step.n}</span>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-results sp-results--dark" data-theme="dark">
        <div className="container">
          <div className="sp-results__header">
            <span className="section-label reveal">O que muda</span>
            <h2 className="reveal">O impacto real de consultoria<br />e treinamento bem feitos.</h2>
            <p className="reveal">Conhecimento que gera ação — não apenas reflexão.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">clareza</div>
              <div className="sp-result__label">estratégica imediata</div>
              <p>Após o diagnóstico e consultoria, gestores e times saem com um plano de ação claro — sabendo o que fazer, por onde começar e qual resultado esperar.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">adoção</div>
              <div className="sp-result__label">real de novas ferramentas</div>
              <p>Treinamentos práticos garantem que CRM, automações e novas metodologias sejam efetivamente usados — não apenas instalados e esquecidos.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">autoridade</div>
              <div className="sp-result__label">do palestrante na empresa</div>
              <p>Palestrantes Dumah são especialistas com experiência prática — não acadêmicos. O conteúdo é reconhecido como aplicável pelo público corporativo mais exigente.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter clareza estratégica e uma equipe capacitada?</h2>
              <p>Diagnóstico gratuito do seu momento atual. Em 48h você recebe uma proposta personalizada com o formato ideal de consultoria ou treinamento para o seu contexto.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Proposta customizada para seu contexto', 'Conteúdo prático e aplicável', 'Follow-up pós-entrega incluído'].map((g) => (
                  <div className="sp-cta-g" key={g}><i className="fa-solid fa-check"></i> {g}</div>
                ))}
              </div>
              <div className="sp-cta__alt">
                <span>Prefere falar agora?</span>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener">WhatsApp →</a>
                <a href="mailto:contato@dumahtech.com.br">contato@dumahtech.com.br</a>
              </div>
            </div>
            <div className="reveal">
              <ServiceContactForm textareaLabel="Qual é o desafio que você quer resolver com consultoria ou treinamento?" textareaPlaceholder="Ex: Minha equipe não usa o CRM, não sei por onde começar meu marketing, quero uma palestra para o time..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
