import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Automações e Agentes de IA — Dumah Tech · Automate Flow',
  description: 'Seu negócio trabalhando 24h. Agentes de IA que atendem, qualificam e vendem. Automações que escalam sua operação.',
}

export default function AutomacoesIAPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--light" data-theme="light">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back sp-back--dark reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Automate Flow · Tecnologia própria</div>
              <h1 className="sp-hero__title reveal">Automações &amp;<br /><span className="sp-hero__accent">Agentes de IA</span></h1>
              <p className="sp-hero__sub reveal">Seu negócio trabalhando 24h — mesmo enquanto você dorme. Agentes de inteligência artificial que atendem, qualificam e vendem. Automações que eliminam o trabalho manual e escalam sua operação sem contratar.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost" style={{ color: 'var(--muted)', borderColor: 'var(--gray2)' }}>Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>0s</strong>
                  <span>tempo de resposta com IA</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>24h</strong>
                  <span>atendimento automático</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>5</strong>
                  <span>canais automatizados</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 320" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <circle cx="170" cy="152" r="42" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1.5" className="il-fade il-d2"/>
                  <circle cx="170" cy="152" r="28" fill="rgba(38,67,191,0.12)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".4"/>
                  <circle cx="170" cy="152" r="14" fill="#2643bf" opacity=".2" className="il-fade il-d3"/>
                  <text x="160" y="148" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="800" fill="#2643bf">AI</text>
                  <text x="152" y="162" fontFamily="Inter,sans-serif" fontSize="6.5" fill="#2643bf" opacity=".5" letterSpacing=".08em">AUTOMATE</text>

                  <circle cx="170" cy="152" r="76" stroke="#2643bf" strokeWidth="1" strokeDasharray="3 7" strokeOpacity=".18" style={{animation:'il-spin 28s linear infinite',transformOrigin:'170px 152px'}}/>

                  <line x1="170" y1="152" x2="62"  y2="232" stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-line" style={{D:'136'}}/>
                  <line x1="170" y1="152" x2="56"  y2="70"  stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-line" style={{D:'144',animationDelay:'.15s'}}/>
                  <line x1="170" y1="152" x2="284" y2="70"  stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-line" style={{D:'144',animationDelay:'.3s'}}/>
                  <line x1="170" y1="152" x2="278" y2="232" stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-line" style={{D:'136',animationDelay:'.45s'}}/>
                  <line x1="170" y1="152" x2="170" y2="18"  stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-line" style={{D:'134',animationDelay:'.6s'}}/>

                  <circle cx="62" cy="232" r="24" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d3"/>
                  <text x="49" y="229" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#2643bf">WA</text>
                  <text x="43" y="240" fontFamily="Inter,sans-serif" fontSize="6.5" fill="#2643bf" opacity=".45">WhatsApp</text>

                  <circle cx="56" cy="70" r="24" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d2"/>
                  <text x="47" y="67" fontFamily="Inter,sans-serif" fontSize="9" fill="#2643bf" fontWeight="700">IG</text>
                  <text x="37" y="78" fontFamily="Inter,sans-serif" fontSize="6.5" fill="#2643bf" opacity=".45">Instagram</text>

                  <circle cx="284" cy="70" r="24" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d2"/>
                  <text x="269" y="69" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" letterSpacing="0">@</text>
                  <text x="269" y="78" fontFamily="Inter,sans-serif" fontSize="6.5" fill="#2643bf" opacity=".45">E-mail</text>

                  <circle cx="278" cy="232" r="24" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1.5" className="il-fade il-d3"/>
                  <text x="264" y="229" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#2643bf">CRM</text>
                  <text x="261" y="240" fontFamily="Inter,sans-serif" fontSize="6.5" fill="#2643bf" opacity=".45">Automate</text>

                  <circle cx="170" cy="18" r="18" fill="#2643bf" opacity=".15" stroke="#2643bf" strokeWidth="1.5" className="il-fade il-d1"/>
                  <text x="161" y="14" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="700" fill="#2643bf">LEAD</text>
                  <text x="158" y="25" fontFamily="Inter,sans-serif" fontSize="6" fill="#2643bf" opacity=".45">qualif.</text>

                  <circle cx="116" cy="192" r="3" fill="#2643bf" opacity=".65" style={{animation:'il-pulse 2s ease infinite',animationDelay:'.2s'}}/>
                  <circle cx="113" cy="111" r="3" fill="#2643bf" opacity=".65" style={{animation:'il-pulse 2s ease infinite',animationDelay:'.7s'}}/>
                  <circle cx="227" cy="111" r="3" fill="#2643bf" opacity=".65" style={{animation:'il-pulse 2s ease infinite',animationDelay:'1.1s'}}/>
                  <circle cx="224" cy="192" r="3" fill="#2643bf" opacity=".65" style={{animation:'il-pulse 2s ease infinite',animationDelay:'1.5s'}}/>
                  <circle cx="170" cy="85"  r="3" fill="#2643bf" opacity=".65" style={{animation:'il-pulse 2s ease infinite',animationDelay:'1.9s'}}/>

                  <rect x="98" y="276" width="144" height="40" rx="8" fill="rgba(38,67,191,0.09)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <circle cx="123" cy="296" r="5" fill="#22c55e" style={{animation:'il-pulse 1.8s ease infinite'}}/>
                  <circle cx="123" cy="296" r="9" stroke="#22c55e" strokeWidth="1" opacity=".3" style={{animation:'il-ping 1.8s ease-out infinite'}}/>
                  <text x="136" y="292" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="700" fill="#2643bf">24h ativo</text>
                  <text x="136" y="307" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".45">resposta em 0 segundos</text>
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
            <h2 className="reveal">Inteligência artificial<br />a serviço do seu negócio.</h2>
            <p className="reveal">Não é automação genérica. São agentes treinados com o seu negócio, suas objeções e seu tom de voz — que trabalham enquanto você descansa.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-robot', name: 'Agente de IA — Atendimento', desc: 'IA treinada com o seu negócio que responde dúvidas, qualifica leads e agenda horários automaticamente — no WhatsApp, Instagram e site. Sem intervenção humana.' },
              { icon: 'fa-handshake', name: 'Agente de IA — Vendas', desc: 'Agente especializado em conduzir conversas de vendas: apresenta serviços, supera objeções, faz follow-up automático e encaminha leads quentes para o time humano.' },
              { icon: 'fa-gears', name: 'Automação de Tarefas', desc: 'Processos manuais que sua equipe repete todos os dias — agendamentos, confirmações, lembretes, cobranças — automatizados e integrados ao seu sistema.' },
              { icon: 'fa-instagram', name: 'DM Automático — Instagram', desc: 'Respostas automáticas a DMs, comentários e menções no Instagram. Nutri leads que interagem com seu conteúdo antes mesmo de mandarem mensagem direto.' },
              { icon: 'fa-whatsapp', name: 'WhatsApp Inteligente', desc: 'Fluxos de conversa inteligentes no WhatsApp Business integrados ao Automate Flow: qualificação, agendamento, envio de proposta e follow-up — tudo automático.' },
              { icon: 'fa-envelope', name: 'Sequências de E-mail', desc: 'Automações de e-mail baseadas em comportamento: abertura, clique, etapa do funil. Nurturing personalizado que mantém seu lead aquecido sem trabalho manual.' },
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
            <h2 className="reveal">Do mapeamento à ativação.</h2>
            <p className="reveal">Processo estruturado para garantir que os agentes funcionem perfeitamente antes de ir ao ar.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Mapeamento de Processos', desc: 'Entendemos como seu negócio funciona hoje, quais tarefas são repetitivas e onde estão os gargalos que consomem tempo da equipe.' },
              { n: '02', title: 'Configuração & Treinamento IA', desc: 'Treinamos os agentes com informações do seu negócio, produtos, objeções comuns e tom de voz. Configuramos os fluxos em cada canal.' },
              { n: '03', title: 'Testes & Ativação', desc: 'Testamos cada fluxo com cenários reais antes de ativar. Ajustamos respostas, gatilhos e integrações para garantir funcionamento perfeito.' },
              { n: '04', title: 'Monitoramento & Evolução', desc: 'Acompanhamos métricas de atendimento, taxa de conversão dos agentes e evoluímos os fluxos com base nos dados reais de interação.' },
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
            <h2 className="reveal">O que você pode esperar<br />nos primeiros 30 dias.</h2>
            <p className="reveal">Resultados reais dos nossos clientes após implementação dos agentes de IA.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">20h</div>
              <div className="sp-result__label">economizadas por semana</div>
              <p>Média de horas que equipes recuperam depois de automatizar qualificação de leads, agendamentos e follow-ups pelo WhatsApp.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">0s</div>
              <div className="sp-result__label">tempo de resposta</div>
              <p>Leads que entram fora do horário comercial são respondidos instantaneamente pela IA — sem perder a oportunidade para o concorrente.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">+40%</div>
              <div className="sp-result__label">taxa de agendamento</div>
              <p>Quando o lead é respondido em segundos e guiado pelo agente de IA, a probabilidade de agendamento aumenta significativamente.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter IA trabalhando pelo seu negócio 24h por dia?</h2>
              <p>Diagnóstico gratuito dos seus processos atuais. Em 48h você recebe uma proposta com quais automações fariam mais impacto no seu negócio agora.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Agentes treinados com seu negócio', 'Integração com WhatsApp e Instagram', 'Suporte contínuo e evolução dos fluxos'].map((g) => (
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
              <ServiceContactForm textareaLabel="Quais processos você mais quer automatizar hoje?" textareaPlaceholder="Ex: Responder WhatsApp, qualificar leads, agendar consultas, fazer follow-up..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
