import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Audiovisual & Produção — Dumah Tech',
  description: 'Conteúdo visual que para o scroll e gera desejo. Produção audiovisual estratégica para redes sociais, campanhas e posicionamento.',
}

export default function AudiovisualPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--dark" data-theme="dark">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Produção de Conteúdo</div>
              <h1 className="sp-hero__title reveal">Produção<br /><span className="sp-hero__accent">Audiovisual</span></h1>
              <p className="sp-hero__sub reveal">Conteúdo visual que para o scroll e gera desejo. Não produzimos vídeos por produzir — produzimos conteúdo estratégico que vende sua autoridade antes da reunião comercial.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost">Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>5</strong>
                  <span>tipos de entrega</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>IA + humano</strong>
                  <span>melhor dos dois mundos</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>alto</strong>
                  <span>padrão de produção</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <circle cx="170" cy="138" r="110" stroke="rgba(255,255,245,0.04)" strokeWidth="1" className="il-fade il-d1"/>
                  <circle cx="170" cy="138" r="90"  stroke="rgba(255,255,245,0.06)" strokeWidth="1" className="il-fade il-d1"/>
                  <circle cx="170" cy="138" r="72"  stroke="rgba(255,255,245,0.08)" strokeWidth="1.2" className="il-fade il-d2"/>
                  <circle cx="170" cy="138" r="54"  stroke="rgba(123,129,243,0.18)" strokeWidth="1"   className="il-fade il-d2"/>
                  <circle cx="170" cy="138" r="38"  stroke="rgba(123,129,243,0.3)"  strokeWidth="1.5" className="il-fade il-d3"/>
                  <circle cx="170" cy="138" r="22"  fill="rgba(123,129,243,0.14)" stroke="#7b81f3" strokeWidth="1.5" className="il-fade il-d4"/>
                  <circle cx="170" cy="138" r="8"   fill="#7b81f3" opacity=".6" className="il-fade il-d4"/>

                  <line x1="170" y1="48"  x2="170" y2="228" stroke="rgba(255,255,245,0.04)" strokeWidth="1"/>
                  <line x1="80"  y1="93"  x2="260" y2="183" stroke="rgba(255,255,245,0.04)" strokeWidth="1"/>
                  <line x1="80"  y1="183" x2="260" y2="93"  stroke="rgba(255,255,245,0.04)" strokeWidth="1"/>

                  <rect x="0"   y="0"  width="340" height="32" rx="4" fill="rgba(255,255,245,0.03)" stroke="rgba(255,255,245,0.08)" strokeWidth="1" className="il-fade il-d1"/>
                  <rect x="8"   y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.08)"/>
                  <rect x="38"  y="5"  width="22"  height="22" rx="3" fill="rgba(123,129,243,0.2)"/>
                  <rect x="68"  y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.08)"/>
                  <rect x="98"  y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.06)"/>
                  <rect x="128" y="5"  width="22"  height="22" rx="3" fill="rgba(123,129,243,0.15)"/>
                  <rect x="158" y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.08)"/>
                  <rect x="188" y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.06)"/>
                  <rect x="218" y="5"  width="22"  height="22" rx="3" fill="rgba(123,129,243,0.18)"/>
                  <rect x="248" y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.08)"/>
                  <rect x="278" y="5"  width="22"  height="22" rx="3" fill="rgba(255,255,245,0.06)"/>
                  <rect x="308" y="5"  width="24"  height="22" rx="3" fill="rgba(255,255,245,0.08)"/>

                  <circle cx="170" cy="138" r="22" fill="rgba(123,129,243,0.08)" stroke="#7b81f3" strokeWidth="1.5" className="il-fade il-d4"/>
                  <polygon points="165,130 165,146 178,138" fill="#7b81f3" opacity=".8" className="il-fade il-d5"/>

                  <circle cx="30" cy="138" r="7" fill="#ff4444" style={{animation:'il-pulse 1.2s ease infinite'}}/>
                  <circle cx="30" cy="138" r="12" stroke="#ff4444" strokeWidth="1" opacity=".2" style={{animation:'il-ping 1.2s ease-out infinite'}}/>
                  <text x="44" y="143" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="rgba(255,255,245,0.5)" letterSpacing=".08em">REC</text>

                  <rect x="0"   y="256" width="340" height="44" rx="4" fill="rgba(255,255,245,0.02)" stroke="rgba(255,255,245,0.06)" strokeWidth="1" className="il-fade il-d4"/>

                  <rect x="10"  y="270" width="4" height="16" rx="2" fill="#7b81f3" opacity=".3"/>
                  <rect x="18"  y="264" width="4" height="28" rx="2" fill="#7b81f3" opacity=".4"/>
                  <rect x="26"  y="268" width="4" height="20" rx="2" fill="#7b81f3" opacity=".35"/>
                  <rect x="34"  y="272" width="4" height="12" rx="2" fill="#7b81f3" opacity=".3"/>
                  <rect x="42"  y="262" width="4" height="32" rx="2" fill="#7b81f3" opacity=".5"/>
                  <rect x="50"  y="267" width="4" height="22" rx="2" fill="#7b81f3" opacity=".4"/>
                  <rect x="58"  y="270" width="4" height="16" rx="2" fill="#7b81f3" opacity=".3"/>
                  <rect x="66"  y="265" width="4" height="26" rx="2" fill="#7b81f3" opacity=".45"/>
                  <rect x="74"  y="268" width="4" height="20" rx="2" fill="#7b81f3" opacity=".38"/>
                  <rect x="82"  y="272" width="4" height="12" rx="2" fill="#7b81f3" opacity=".28"/>
                  <rect x="90"  y="264" width="4" height="28" rx="2" fill="#7b81f3" opacity=".42"/>
                  <rect x="98"  y="270" width="4" height="16" rx="2" fill="#7b81f3" opacity=".3"/>

                  <line x1="108" y1="258" x2="108" y2="298" stroke="#fffff5" strokeWidth="1.5" opacity=".4"/>
                  <rect x="104" y="258" width="8" height="5" rx="2" fill="rgba(255,255,245,0.4)"/>

                  <rect x="114" y="270" width="4" height="16" rx="2" fill="rgba(255,255,245,0.08)"/>
                  <rect x="122" y="265" width="4" height="26" rx="2" fill="rgba(255,255,245,0.08)"/>
                  <rect x="130" y="268" width="4" height="20" rx="2" fill="rgba(255,255,245,0.06)"/>
                  <rect x="138" y="272" width="4" height="12" rx="2" fill="rgba(255,255,245,0.06)"/>
                  <rect x="146" y="264" width="4" height="28" rx="2" fill="rgba(255,255,245,0.08)"/>
                  <rect x="154" y="267" width="4" height="22" rx="2" fill="rgba(255,255,245,0.06)"/>

                  <text x="290" y="283" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,245,0.25)" fontWeight="600">02:47</text>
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
            <h2 className="reveal">Produção completa.<br />Do roteiro à entrega editada.</h2>
            <p className="reveal">Cada produção pensada para gerar o máximo de conteúdo com o mínimo de tempo do cliente — aproveitamento máximo de cada sessão.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-video', name: 'Sessão Audiovisual', desc: 'Gravação profissional de conteúdo para redes sociais, site e campanhas. Reels, shorts, stories e clipes curtos produzidos em sessão única com aproveitamento máximo.' },
              { icon: 'fa-film', name: 'Vídeo Institucional', desc: 'Vídeo de apresentação da empresa ou do profissional — para site, redes sociais e apresentações comerciais. Narrativa que gera confiança e diferenciação.' },
              { icon: 'fa-scissors', name: 'Edição Profissional', desc: 'Edição de vídeos com corte dinâmico, legendas animadas, trilha sonora, motion graphics e adaptação para cada formato de plataforma (9:16, 16:9, 1:1).' },
              { icon: 'fa-play-circle', name: 'VSL — Video Sales Letter', desc: 'Vídeo de vendas longo com estrutura de copy testada: problema, agitação, solução, prova social e CTA. Para páginas de vendas e campanhas de alto ticket.' },
              { icon: 'fa-camera', name: 'Fotos Corporativas com IA', desc: 'Fotos profissionais corporativas geradas e aprimoradas com IA a partir de selfies ou fotos simples. Qualidade de estúdio sem sessão fotográfica — mais rápido e acessível.' },
              { icon: 'fa-mobile-screen-button', name: 'Conteúdo para Redes', desc: 'Adaptação estratégica do conteúdo produzido para cada plataforma: Reels, TikTok, YouTube Shorts, Stories, LinkedIn e mais — cada um com sua linguagem.' },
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

      <section className="sp-process sp-process--dark" data-theme="dark">
        <div className="container">
          <div className="sp-process__header">
            <span className="section-label reveal">Como funciona</span>
            <h2 className="reveal">Do briefing à entrega.</h2>
            <p className="reveal">Processo profissional de ponta a ponta para garantir o máximo de aproveitamento de cada sessão de produção.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Briefing Criativo', desc: 'Definimos objetivos, mensagens-chave, referências visuais, roteiros e lista de conteúdos a produzir. Nada é improvisado no dia da gravação.' },
              { n: '02', title: 'Pré-Produção', desc: 'Roteiro finalizado, locação definida, equipamentos preparados e guia de looks para o cliente. Tudo planejado para otimizar o tempo de gravação.' },
              { n: '03', title: 'Gravação & Produção', desc: 'Sessão profissional com direção criativa, iluminação, captação de áudio e múltiplos ângulos. Aproveitamos ao máximo cada hora de produção.' },
              { n: '04', title: 'Edição & Entrega', desc: 'Edição completa com todos os elementos, legendas, trilha e adaptação por formato. Entrega com prazo definido e revisão incluída.' },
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

      <section className="sp-results sp-results--light" data-theme="light">
        <div className="container">
          <div className="sp-results__header">
            <span className="section-label reveal">O que muda</span>
            <h2 className="reveal">O impacto do conteúdo<br />audiovisual estratégico.</h2>
            <p className="reveal">Produção que vai além do estético — conteúdo que posiciona, engaja e converte.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">3×</div>
              <div className="sp-result__label">mais engajamento</div>
              <p>Vídeos de alta qualidade com roteiro estratégico geram até 3x mais salvamentos, compartilhamentos e comentários em comparação com conteúdo sem produção.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">confiança</div>
              <div className="sp-result__label">antes da reunião</div>
              <p>Quando o cliente chega na primeira reunião já tendo assistido seu vídeo institucional, o nível de confiança e a predisposição para fechar são muito maiores.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">semanas</div>
              <div className="sp-result__label">de conteúdo em um dia</div>
              <p>Uma sessão bem planejada produz conteúdo suficiente para 4 a 8 semanas de publicação estratégica — aproveitamento máximo do investimento.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter conteúdo visual que posiciona e vende?</h2>
              <p>Diagnóstico gratuito da sua presença audiovisual atual. Em 48h você recebe uma proposta com o tipo de produção ideal para o seu momento e objetivo.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Produção com roteiro estratégico', 'Edição com adaptação por plataforma', 'Aproveitamento máximo de cada sessão'].map((g) => (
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
              <ServiceContactForm textareaLabel="Que tipo de conteúdo audiovisual você precisa?" textareaPlaceholder="Ex: Reels para redes sociais, vídeo institucional, VSL para campanha, fotos profissionais..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
