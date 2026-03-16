import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Gestão de Redes Sociais — Dumah Tech',
  description: 'Presença digital que posiciona. Planejamento estratégico, criação de conteúdo, SEO Social e gestão de comunidade para profissionais e empresas.',
}

export default function RedesSociaisPage() {
  return (
    <RevealWrapper>
      {/* HERO */}
      <section className="sp-hero sp-hero--light" data-theme="light">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back sp-back--dark reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal">
                <span className="sp-hero__cat-dot"></span>
                Marketing Digital
              </div>
              <h1 className="sp-hero__title reveal">
                Gestão de<br /><span className="sp-hero__accent">Redes Sociais</span>
              </h1>
              <p className="sp-hero__sub reveal">
                Presença digital que posiciona — não só que publica. Conteúdo estratégico, consistente e orientado a resultado para profissionais e empresas que levam sua marca a sério.
              </p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost" style={{ color: 'var(--muted)', borderColor: 'var(--gray2)' }}>Falar no WhatsApp</a>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 310" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <rect x="0"   y="0"   width="100" height="96" rx="6" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d1"/>
                  <rect x="110" y="0"   width="100" height="96" rx="6" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".5" className="il-fade il-d2"/>
                  <rect x="220" y="0"   width="120" height="96" rx="6" fill="rgba(38,67,191,0.04)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3" className="il-fade il-d3"/>

                  <rect x="14"  y="58" width="72"  height="6"  rx="3" fill="#2643bf" opacity=".18" className="il-fade il-d1"/>
                  <rect x="14"  y="70" width="48"  height="4"  rx="2" fill="#2643bf" opacity=".1"  className="il-fade il-d1"/>
                  <rect x="124" y="58" width="72"  height="6"  rx="3" fill="#2643bf" opacity=".12" className="il-fade il-d2"/>
                  <rect x="234" y="58" width="88"  height="6"  rx="3" fill="#2643bf" opacity=".1"  className="il-fade il-d3"/>

                  <rect x="10" y="10" width="80" height="42" rx="4" fill="#2643bf" opacity=".12" className="il-fade il-d1"/>
                  <circle cx="50" cy="31" r="10" fill="#2643bf" opacity=".18" className="il-fade il-d1"/>

                  <rect x="0"   y="106" width="100" height="96" rx="6" fill="rgba(38,67,191,0.05)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3" className="il-fade il-d2"/>
                  <rect x="110" y="106" width="100" height="96" rx="6" fill="rgba(38,67,191,0.1)"  stroke="#2643bf" strokeWidth="1.5" className="il-fade il-d3"/>
                  <rect x="220" y="106" width="120" height="96" rx="6" fill="rgba(38,67,191,0.04)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3" className="il-fade il-d4"/>

                  <rect x="120" y="116" width="80" height="50" rx="4" fill="#2643bf" opacity=".14" className="il-fade il-d3"/>
                  <rect x="124" y="172" width="56" height="5"  rx="2" fill="#2643bf" opacity=".2"  className="il-fade il-d3"/>

                  <polyline points="0,270 55,258 100,248 155,235 200,220 255,208 300,195 340,178"
                    stroke="#2643bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="il-line" style={{D:'520'}}/>
                  <circle cx="340" cy="178" r="5" fill="#2643bf" className="il-fade il-d4"/>
                  <circle cx="340" cy="178" r="9" stroke="#2643bf" strokeWidth="1" opacity=".3" className="il-dot-ping" style={{animationDelay:'.2s'}}/>

                  <rect x="4" y="214" width="88" height="28" rx="14" fill="#212121" className="il-fade il-d4"/>
                  <text x="20" y="232" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="700" fill="#fffff5" opacity=".9">❤846 likes</text>

                  <rect x="200" y="212" width="106" height="28" rx="14" fill="#2643bf" className="il-fade il-d5"/>
                  <text x="215" y="230" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#fffff5">+2k seguidores</text>

                  <rect x="118" y="280" width="104" height="26" rx="13" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="133" y="297" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="600" fill="#2643bf">34 comentários </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE ESTÁ INCLUÍDO */}
      <section className="sp-includes sp-includes--dark" data-theme="dark">
        <div className="container">
          <div className="sp-includes__header">
            <span className="section-label section-label--light reveal">O que está incluído</span>
            <h2 className="reveal">Cada frente de atuação,<br />com propósito e método.</h2>
            <p className="reveal">Não é gestão de redes por gestão. É construção de presença digital que converte seguidores em clientes.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-bullseye', name: 'Planejamento Estratégico', desc: 'Definição de objetivos, personas, tom de voz e posicionamento antes de publicar um único post. Começamos pelo diagnóstico, não pelo conteúdo.' },
              { icon: 'fa-calendar-days', name: 'Calendário Editorial', desc: 'Planejamento mensal com datas, temas, formatos e objetivos por publicação. Sem improvisos, sem publicação sem propósito.' },
              { icon: 'fa-pen-nib', name: 'Criação de Conteúdo', desc: 'Copy, design e roteiro de vídeos produzidos pela equipe Dumah. Conteúdo que educa, posiciona e gera desejo — não só curtidas.' },
              { icon: 'fa-magnifying-glass', name: 'SEO Social', desc: 'Otimização de perfis, hashtags estratégicas, palavras-chave em legendas e bio para ser encontrado organicamente dentro das plataformas.' },
              { icon: 'fa-comments', name: 'Gestão de Comunidade', desc: 'Respostas a comentários, DMs e interações que constroem relacionamento real com sua audiência e aumentam o engajamento orgânico.' },
              { icon: 'fa-chart-bar', name: 'Análise de Métricas', desc: 'Relatórios mensais com os dados que importam: alcance, engajamento, crescimento de seguidores qualificados e conversões vindas das redes.' },
              { icon: 'fa-gem', name: 'Posicionamento Único', desc: 'Diferenciação clara no seu segmento. Trabalhamos para que seu perfil seja reconhecido como referência — não como mais um no feed.' },
              { icon: 'fa-chart-line', name: 'Análise de Tendências', desc: 'Monitoramento de tendências do setor e do algoritmo para aproveitar formatos e temas em alta antes que saturem.' },
              { icon: 'fa-handshake', name: 'Marketing de Influência', desc: 'Mapeamento e ativação de microinfluenciadores e parceiros estratégicos alinhados ao seu público — sem desperdício de budget.' },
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

      {/* COMO FUNCIONA */}
      <section className="sp-process sp-process--light" data-theme="light">
        <div className="container">
          <div className="sp-process__header">
            <span className="section-label reveal">Como funciona</span>
            <h2 className="reveal">Do diagnóstico à execução.</h2>
            <p className="reveal">Um processo claro, sem achismo — com estratégia definida antes de publicar o primeiro conteúdo.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Diagnóstico de Marca', desc: 'Auditamos seu perfil atual, analisamos concorrentes e identificamos oportunidades de posicionamento únicas para o seu segmento.' },
              { n: '02', title: 'Estratégia & Planejamento', desc: 'Definimos personas, tom de voz, pilares de conteúdo e objetivos mensuráveis. Criamos o calendário editorial do primeiro mês.' },
              { n: '03', title: 'Produção & Publicação', desc: 'Nossa equipe cria, revisa e publica cada conteúdo no horário de maior alcance, com copy e design alinhados à sua identidade.' },
              { n: '04', title: 'Otimização Contínua', desc: 'Relatórios semanais, análise de performance e ajustes mensais de estratégia com base no que os dados mostram — não no que achamos.' },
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

      {/* RESULTADOS */}
      <section className="sp-results sp-results--gray" data-theme="light">
        <div className="container">
          <div className="sp-results__header">
            <span className="section-label reveal">Resultados esperados</span>
            <h2 className="reveal">O que você pode esperar<br />nos primeiros 90 dias.</h2>
            <p className="reveal">Baseado nos resultados dos nossos clientes ativos. Sem promessa vaga — com acompanhamento semanal.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">+3×</div>
              <div className="sp-result__label">Alcance orgânico</div>
              <p>Perfis otimizados com estratégia de conteúdo consistente atingem até 3 vezes mais pessoas sem investimento em tráfego pago.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">60%</div>
              <div className="sp-result__label">Mais engajamento real</div>
              <p>Conteúdo estratégico gera comentários, compartilhamentos e salvamentos — não apenas curtidas que não convertem.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">∞</div>
              <div className="sp-result__label">Autoridade no segmento</div>
              <p>Posicionamento consistente ao longo dos meses transforma seu perfil em referência — o que gera indicações orgânicas e novos clientes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <ServiceCTA
        title="Pronto para construir uma presença digital que realmente posiciona?"
        subtitle="Nosso diagnóstico inicial é gratuito. Em 48h você recebe uma proposta personalizada com o que faz sentido para o seu momento."
        garantias={['Diagnóstico gratuito e sem compromisso', 'Proposta personalizada em até 48h', 'Estratégia definida antes de qualquer produção', 'Relatórios mensais com métricas reais']}
        textareaLabel="Qual é o maior desafio nas suas redes sociais hoje?"
        textareaPlaceholder="Ex: Não sei o que postar, meu perfil não cresce, não tenho tempo para gerir..."
      />
    </RevealWrapper>
  )
}

function ServiceCTA({ title, subtitle, garantias, textareaLabel, textareaPlaceholder }) {
  return (
    <section className="sp-cta" data-theme="dark">
      <div className="container">
        <div className="sp-cta__inner">
          <div className="sp-cta__left reveal">
            <span className="section-label section-label--light">Próximo passo</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
            <div className="sp-cta__garantias">
              {garantias.map((g) => (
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
            <ServiceContactForm textareaLabel={textareaLabel} textareaPlaceholder={textareaPlaceholder} />
          </div>
        </div>
      </div>
    </section>
  )
}
