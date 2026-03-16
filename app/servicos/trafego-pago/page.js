import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Tráfego Pago — Dumah Tech',
  description: 'Mais clientes. Menos desperdício. Campanhas inteligentes Meta Ads e Google Ads para gerar leads qualificados.',
}

export default function TrafegoPagoPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--dark" data-theme="dark">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Performance &amp; Growth</div>
              <h1 className="sp-hero__title reveal">Tráfego<br /><span className="sp-hero__accent">Pago</span></h1>
              <p className="sp-hero__sub reveal">Mais clientes. Menos desperdício. Resultado mensurável. Campanhas inteligentes que alimentam seu funil com oportunidades reais — não apenas impressões e cliques sem conversão.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost">Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>+127%</strong>
                  <span>leads em 90 dias</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>6</strong>
                  <span>frentes de atuação</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>ROAS</strong>
                  <span>otimizado semanalmente</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <line x1="0" y1="220" x2="340" y2="220" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="0" y1="180" x2="340" y2="180" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="0" y1="140" x2="340" y2="140" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="0" y1="100" x2="340" y2="100" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="0" y1="60"  x2="340" y2="60"  stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>

                  <rect x="10"  y="190" width="44" height="30"  rx="4" fill="rgba(123,129,243,0.25)" className="il-bar il-d1" style={{animationDelay:'.1s'}}/>
                  <rect x="66"  y="170" width="44" height="50"  rx="4" fill="rgba(123,129,243,0.3)"  className="il-bar il-d2" style={{animationDelay:'.2s'}}/>
                  <rect x="122" y="145" width="44" height="75"  rx="4" fill="rgba(123,129,243,0.38)" className="il-bar il-d3" style={{animationDelay:'.3s'}}/>
                  <rect x="178" y="110" width="44" height="110" rx="4" fill="#7b81f3" opacity=".55"   className="il-bar il-d4" style={{animationDelay:'.4s'}}/>
                  <rect x="234" y="70"  width="44" height="150" rx="4" fill="#7b81f3"                className="il-bar il-d5" style={{animationDelay:'.5s'}}/>

                  <rect x="234" y="70" width="44" height="150" rx="4" fill="none" stroke="#7b81f3" strokeWidth="1.5" opacity=".4"/>

                  <polyline points="32,192 88,172 144,148 200,113 256,73"
                    stroke="#fffff5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity=".4"
                    className="il-line" style={{D:'380'}}/>

                  <circle cx="32"  cy="192" r="3" fill="rgba(255,255,245,0.5)" className="il-fade il-d1"/>
                  <circle cx="88"  cy="172" r="3" fill="rgba(255,255,245,0.5)" className="il-fade il-d2"/>
                  <circle cx="144" cy="148" r="3" fill="rgba(255,255,245,0.5)" className="il-fade il-d3"/>
                  <circle cx="200" cy="113" r="3" fill="rgba(255,255,245,0.5)" className="il-fade il-d4"/>
                  <circle cx="256" cy="73"  r="5" fill="#fffff5" className="il-fade il-d5"/>

                  <rect x="266" y="34" width="70" height="32" rx="6" fill="#7b81f3" className="il-fade il-d5"/>
                  <text x="276" y="47" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#fffff5">+127%</text>
                  <text x="276" y="58" fontFamily="Inter,sans-serif" fontSize="8"  fill="rgba(255,255,245,0.7)">leads / 90d</text>

                  <circle cx="52" cy="36" r="28" stroke="rgba(255,255,245,0.1)" strokeWidth="1.5" fill="none" className="il-fade il-d2"/>
                  <circle cx="52" cy="36" r="20" stroke="rgba(255,255,245,0.12)" strokeWidth="1" fill="none"/>
                  <circle cx="52" cy="36" r="12" stroke="#7b81f3" strokeWidth="1.5" fill="none" className="il-fade il-d3"/>
                  <circle cx="52" cy="36" r="4"  fill="#7b81f3" className="il-fade il-d4"/>
                  <text x="86" y="32" fontFamily="Inter,sans-serif" fontSize="12" fontWeight="700" fill="rgba(255,255,245,0.7)">ROAS</text>
                  <text x="86" y="46" fontFamily="Inter,sans-serif" fontSize="16" fontWeight="800" fill="#fffff5">3×</text>

                  <rect x="0" y="240" width="110" height="34" rx="6" fill="rgba(255,255,245,0.05)" stroke="rgba(255,255,245,0.1)" strokeWidth="1" className="il-fade il-d4"/>
                  <text x="12" y="254" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,245,0.35)" fontWeight="600" letterSpacing=".08em">CUSTO POR LEAD</text>
                  <text x="12" y="267" fontFamily="Inter,sans-serif" fontSize="13" fontWeight="700" fill="#7b81f3">-40%</text>

                  <text x="10"  y="234" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.2)" fontWeight="500">META</text>
                  <text x="66"  y="234" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.2)" fontWeight="500">GOOG</text>
                  <text x="120" y="234" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.2)" fontWeight="500">SEO</text>
                  <text x="178" y="234" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.25)" fontWeight="500">GEO</text>
                  <text x="232" y="234" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.35)" fontWeight="600">PERF.</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-includes sp-includes--light" data-theme="light">
        <div className="container">
          <div className="sp-includes__header">
            <span className="section-label reveal">O que está incluído</span>
            <h2 className="reveal">Performance com método,<br />não com achismo.</h2>
            <p className="reveal">Cada real investido rastreado, cada conversão atribuída. Gestão completa do seu investimento em tráfego pago com foco em resultado real.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-thumbs-up', name: 'Campanhas Meta Ads', desc: 'Gestão completa de anúncios no Instagram e Facebook — desde a criação dos criativos até a segmentação precisa de público e otimização de conversão por etapa do funil.' },
              { icon: 'fa-google', name: 'Google Ads', desc: 'Campanhas de pesquisa, display e YouTube configuradas para capturar demanda existente. Bid estratégico, palavras negativas e landing pages de alta conversão.' },
              { icon: 'fa-magnet', name: 'Inbound Marketing', desc: 'Estratégia de atração por conteúdo que gera leads qualificados organicamente — integrando blog, e-mail marketing, materiais ricos e funis de nutrição.' },
              { icon: 'fa-search', name: 'SEO — Busca Orgânica', desc: 'Otimização técnica e de conteúdo para posicionar seu site no Google. Pesquisa de palavras-chave, on-page SEO, link building e autoridade de domínio.' },
              { icon: 'fa-robot', name: 'GEO — Busca com IA', desc: 'Otimização para aparecer nas respostas de IAs como ChatGPT, Perplexity e Google SGE. A nova fronteira do SEO, onde poucos concorrentes ainda estão.' },
              { icon: 'fa-chart-bar', name: 'Marketing de Performance', desc: 'Relatórios semanais com CPL, CPA, ROAS e outras métricas que importam. Decisões tomadas com dados — não com achismo ou feeling.' },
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
            <h2 className="reveal">Do diagnóstico à escala.</h2>
            <p className="reveal">Processo claro com análise antes de investir um único real. Porque tráfego sem estratégia é só desperdício.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Diagnóstico & Auditoria', desc: 'Analisamos campanhas anteriores, pixel de rastreamento, landing pages e funil atual. Identificamos onde o dinheiro está sendo desperdiçado.' },
              { n: '02', title: 'Estratégia & Estrutura', desc: 'Definimos canais prioritários, públicos-alvo, orçamento por etapa do funil e criamos as landing pages de destino com foco em conversão.' },
              { n: '03', title: 'Lançamento & Teste', desc: 'Ativamos campanhas com testes A/B em criativos, públicos e copies. Os primeiros 15 dias são de aprendizado e otimização acelerada.' },
              { n: '04', title: 'Escala & Relatório', desc: 'Escalamos o que funciona, pausamos o que não converte e entregamos relatório semanal com os números reais do seu investimento.' },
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
            <span className="section-label reveal">Resultados esperados</span>
            <h2 className="reveal">O que você pode esperar<br />nos primeiros 90 dias.</h2>
            <p className="reveal">Baseado nos resultados dos clientes ativos. Números reais, sem promessa vaga.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">+127%</div>
              <div className="sp-result__label">leads em 90 dias</div>
              <p>Resultado de um consultório odontológico em Natal/RN após reestruturação completa das campanhas Meta Ads com integração ao CRM.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">-40%</div>
              <div className="sp-result__label">custo por lead</div>
              <p>Redução média do CPL após os primeiros 30 dias de otimização, quando os algoritmos são calibrados com dados reais de conversão.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">3×</div>
              <div className="sp-result__label">retorno sobre investimento</div>
              <p>ROAS médio das campanhas que integramos ao Automate Flow — leads capturados já entram automaticamente no funil de qualificação.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para parar de desperdiçar verba e começar a gerar leads de verdade?</h2>
              <p>Diagnóstico gratuito do seu tráfego atual. Em 48h você recebe uma análise completa com o que está sendo desperdiçado e o potencial real das suas campanhas.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Proposta personalizada em até 48h', 'Campanhas com rastreamento completo', 'Relatórios semanais com métricas reais'].map((g) => (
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
              <ServiceContactForm textareaLabel="Qual é o maior desafio com seu tráfego pago hoje?" textareaPlaceholder="Ex: Não sei se minhas campanhas estão otimizadas, CPL alto, não consigo escalar..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
