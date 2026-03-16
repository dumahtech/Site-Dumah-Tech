import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Consultoria de Vendas — Dumah Tech',
  description: 'Processo comercial que fecha mais — com método, não com achismo. Estruturamos, treinamos e monitoramos sua operação de vendas.',
}

export default function VendasPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--light" data-theme="light">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back sp-back--dark reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Consultoria Comercial</div>
              <h1 className="sp-hero__title reveal">Vendas com<br /><span className="sp-hero__accent">Método</span></h1>
              <p className="sp-hero__sub reveal">Processo comercial que fecha mais — com método, não com achismo. Estruturamos, treinamos e monitoramos sua operação de vendas para gerar resultado previsível e escalável.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost" style={{ color: 'var(--muted)', borderColor: 'var(--gray2)' }}>Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>+35%</strong>
                  <span>taxa de conversão</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>5</strong>
                  <span>frentes de atuação</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>30 dias</strong>
                  <span>para primeiros resultados</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 310" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <text x="132" y="14" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#2643bf" opacity=".5" letterSpacing=".12em">FUNIL DE VENDAS</text>

                  <path d="M20,24 L320,24 L290,68 L50,68 Z" fill="rgba(38,67,191,0.12)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d1"/>
                  <text x="152" y="51" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">Leads</text>

                  <rect x="280" y="30" width="52" height="22" rx="11" fill="rgba(38,67,191,0.12)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d1"/>
                  <text x="293" y="44" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">100</text>

                  <path d="M50,74 L290,74 L260,118 L80,118 Z" fill="rgba(38,67,191,0.16)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d2"/>
                  <text x="140" y="101" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">Qualificados</text>
                  <rect x="264" y="80" width="44" height="22" rx="11" fill="rgba(38,67,191,0.16)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d2"/>
                  <text x="276" y="95" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">47</text>

                  <path d="M80,124 L260,124 L226,168 L114,168 Z" fill="rgba(38,67,191,0.22)" stroke="#2643bf" strokeWidth="1.2" className="il-fade il-d3"/>
                  <text x="147" y="151" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">Propostas</text>
                  <rect x="234" y="130" width="36" height="22" rx="11" fill="rgba(38,67,191,0.22)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d3"/>
                  <text x="244" y="145" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">23</text>

                  <path d="M114,174 L226,174 L200,218 L140,218 Z" fill="#2643bf" opacity=".35" className="il-fade il-d4"/>
                  <text x="152" y="201" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">Clientes</text>
                  <rect x="208" y="180" width="28" height="22" rx="11" fill="#2643bf" opacity=".5" className="il-fade il-d4"/>
                  <text x="215" y="195" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#fffff5">12</text>

                  <path d="M32 68 L32 74" stroke="#2643bf" strokeWidth="1" marker-end="url(#a)" strokeOpacity=".3"/>
                  <text x="2"  y="64"  fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">47%</text>
                  <path d="M62 118 L62 124" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3"/>
                  <text x="32" y="114" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">49%</text>
                  <path d="M92 168 L92 174" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3"/>
                  <text x="62" y="164" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">52%</text>

                  <rect x="72" y="232" width="196" height="42" rx="8" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="100" y="250" fontFamily="Inter,sans-serif" fontSize="10" fill="#2643bf" opacity=".5" fontWeight="600">taxa de conversão</text>
                  <text x="118" y="267" fontFamily="Inter,sans-serif" fontSize="18" fontWeight="800" fill="#2643bf">+35%</text>

                  <rect x="0" y="232" width="64" height="42" rx="6" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d5"/>
                  <text x="10" y="250" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">tempo</text>
                  <text x="8"  y="263" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="700" fill="#2643bf">30d</text>

                  <rect x="278" y="232" width="62" height="42" rx="6" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d5"/>
                  <text x="286" y="250" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".4">modelo</text>
                  <text x="284" y="263" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#2643bf">SDR</text>

                  <line x1="170" y1="24" x2="170" y2="218" stroke="#2643bf" strokeWidth="1" strokeDasharray="3 4" strokeOpacity=".1"/>

                  <circle cx="170" cy="220" r="5" fill="#2643bf" opacity=".5" style={{animation:'il-pulse 2s ease infinite'}}/>
                  <circle cx="170" cy="220" r="9" stroke="#2643bf" strokeWidth="1" opacity=".2" style={{animation:'il-ping 2s ease-out infinite'}}/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-includes sp-includes--dark" data-theme="dark">
        <div className="container">
          <div className="sp-includes__header">
            <span className="section-label section-label--light reveal">O que está incluído</span>
            <h2 className="reveal">Do diagnóstico ao playbook.<br />Processo comercial completo.</h2>
            <p className="reveal">Não é treinamento motivacional. É reestruturação do seu processo comercial para gerar resultado previsível e replicável.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-magnifying-glass-chart', name: 'Consultoria Comercial', desc: 'Análise completa do processo de vendas atual, identificação de gargalos, reestruturação do funil e definição de metas realistas com base em dados.' },
              { icon: 'fa-bullhorn', name: 'Prospecção B2B / B2P', desc: 'Estratégias ativas de prospecção para empresas (B2B) e profissionais (B2P) com ICP definido, abordagens personalizadas e cadências de contato estruturadas.' },
              { icon: 'fa-headset', name: 'SDR as a Service', desc: 'Time de pré-vendas dedicado à qualificação de leads e marcação de reuniões para o seu closer. Escale sua capacidade de prospecção sem contratar internamente.' },
              { icon: 'fa-chalkboard-user', name: 'Treinamento de Equipe', desc: 'Capacitação em técnicas de vendas, gestão de objeções, uso do CRM e scripts que convertem. Sua equipe aprende na prática, não só na teoria.' },
              { icon: 'fa-chart-line', name: 'Monitoramento de Resultados', desc: 'Acompanhamento semanal de KPIs comerciais: número de propostas, taxa de conversão por etapa, ticket médio e performance individual de cada vendedor.' },
              { icon: 'fa-file-lines', name: 'Scripts & Playbook', desc: 'Desenvolvimento do Playbook de Vendas completo: scripts de abordagem, e-mails de prospecção, mensagens de follow-up e respostas às objeções mais comuns.' },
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
            <h2 className="reveal">Do diagnóstico ao processo consolidado.</h2>
            <p className="reveal">Reestruturação completa da sua operação comercial em 4 etapas claras.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Diagnóstico Comercial', desc: 'Auditamos o processo de vendas atual, conversas reais e métricas históricas. Identificamos onde as oportunidades estão sendo perdidas e por quê.' },
              { n: '02', title: 'Estruturação do Processo', desc: 'Definimos etapas do funil, ICP, scripts, cadências e metas. Tudo documentado no Playbook de Vendas que a equipe vai seguir.' },
              { n: '03', title: 'Treinamento & Ativação', desc: 'Treinamos a equipe no novo processo, ferramentas e scripts. Acompanhamos as primeiras semanas de execução com feedbacks em tempo real.' },
              { n: '04', title: 'Monitoramento & Ajustes', desc: 'Reuniões semanais de análise de pipeline, identificação de gargalos e ajustes de processo baseados nos resultados reais da equipe.' },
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

      <section className="sp-results sp-results--gray" data-theme="light">
        <div className="container">
          <div className="sp-results__header">
            <span className="section-label reveal">Resultados esperados</span>
            <h2 className="reveal">O que muda quando você tem<br />processo comercial estruturado.</h2>
            <p className="reveal">Resultados reais dos clientes que reestruturaram suas vendas com o Método Dumah.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">+35%</div>
              <div className="sp-result__label">taxa de conversão</div>
              <p>Com processo estruturado e follow-up consistente, leads que antes esfriavam passam a ser convertidos com muito mais eficiência.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">2×</div>
              <div className="sp-result__label">mais propostas por semana</div>
              <p>SDR qualificando leads e agendando reuniões libera o closer para focar 100% em fechar — sem se perder em tarefas operacionais.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">previsível</div>
              <div className="sp-result__label">faturamento mensal</div>
              <p>Com funil visível e processo consistente, você consegue projetar o faturamento do próximo mês com base em dados reais do pipeline.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter um processo de vendas que fecha de forma previsível?</h2>
              <p>Diagnóstico gratuito do seu processo comercial atual. Em 48h você recebe uma proposta com as mudanças que gerariam mais impacto nas suas vendas agora.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Playbook de Vendas documentado', 'Treinamento com acompanhamento real', 'Monitoramento semanal de resultados'].map((g) => (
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
              <ServiceContactForm textareaLabel="Qual é o maior desafio no seu processo de vendas hoje?" textareaPlaceholder="Ex: Taxa de conversão baixa, sem processo definido, equipe não segue o funil, falta de follow-up..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
