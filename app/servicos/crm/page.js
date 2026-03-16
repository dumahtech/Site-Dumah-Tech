import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'CRM & Gestão de Clientes — Dumah Tech · Automate Flow',
  description: 'Nenhum lead esquecido. Nenhuma oportunidade perdida. CRM integrado para gestão completa do seu funil de vendas.',
}

export default function CRMPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--dark" data-theme="dark">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Automate Flow · Tecnologia própria</div>
              <h1 className="sp-hero__title reveal">CRM &amp;<br /><span className="sp-hero__accent">Gestão de Clientes</span></h1>
              <p className="sp-hero__sub reveal">Nenhum lead esquecido. Nenhuma oportunidade perdida. Seus leads, funil e relacionamento em um só lugar — com inteligência de dados para tomar as decisões certas na hora certa.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost">Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>100%</strong>
                  <span>leads rastreados</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>6</strong>
                  <span>módulos integrados</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>7 dias</strong>
                  <span>para ativar o sistema</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <rect x="0" y="0" width="340" height="28" rx="6" fill="rgba(255,255,245,0.04)" stroke="rgba(255,255,245,0.1)" strokeWidth="1" className="il-fade il-d1"/>
                  <text x="14" y="18" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="rgba(255,255,245,0.3)" letterSpacing=".1em">AUTOMATE FLOW — PIPELINE</text>
                  <circle cx="314" cy="14" r="4" fill="#22c55e" style={{animation:'il-pulse 2s ease infinite'}}/>
                  <circle cx="314" cy="14" r="7" stroke="#22c55e" strokeWidth="1" opacity=".2" style={{animation:'il-ping 2s ease-out infinite'}}/>

                  <rect x="0" y="36" width="104" height="240" rx="5" fill="rgba(255,255,245,0.02)" stroke="rgba(255,255,245,0.07)" strokeWidth="1" className="il-fade il-d1"/>
                  <text x="10" y="52" fontFamily="Inter,sans-serif" fontSize="8"  fontWeight="700" fill="rgba(255,255,245,0.3)" letterSpacing=".08em">LEADS</text>
                  <rect x="48" y="43" width="20" height="14" rx="7" fill="rgba(255,255,245,0.1)"/>
                  <text x="54" y="53" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="rgba(255,255,245,0.5)">8</text>

                  <rect x="6" y="60" width="92" height="40" rx="4" fill="rgba(123,129,243,0.1)" stroke="rgba(123,129,243,0.2)" strokeWidth="1" className="il-fade il-d2"/>
                  <rect x="14" y="68" width="50" height="5" rx="2" fill="rgba(255,255,245,0.18)"/>
                  <rect x="14" y="77" width="36" height="4" rx="2" fill="rgba(255,255,245,0.08)"/>
                  <rect x="6" y="106" width="92" height="40" rx="4" fill="rgba(255,255,245,0.04)" stroke="rgba(255,255,245,0.07)" strokeWidth="1" className="il-fade il-d2"/>
                  <rect x="14" y="114" width="44" height="5" rx="2" fill="rgba(255,255,245,0.12)"/>
                  <rect x="14" y="123" width="32" height="4" rx="2" fill="rgba(255,255,245,0.06)"/>
                  <rect x="6" y="152" width="92" height="40" rx="4" fill="rgba(255,255,245,0.04)" stroke="rgba(255,255,245,0.07)" strokeWidth="1" className="il-fade il-d3"/>
                  <rect x="14" y="160" width="38" height="5" rx="2" fill="rgba(255,255,245,0.1)"/>

                  <rect x="118" y="36" width="104" height="240" rx="5" fill="rgba(255,255,245,0.02)" stroke="rgba(255,255,245,0.07)" strokeWidth="1" className="il-fade il-d2"/>
                  <text x="128" y="52" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="700" fill="rgba(255,255,245,0.3)" letterSpacing=".05em">EM NEGOC.</text>
                  <rect x="166" y="43" width="20" height="14" rx="7" fill="rgba(123,129,243,0.2)"/>
                  <text x="172" y="53" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#7b81f3">5</text>

                  <rect x="124" y="60" width="92" height="40" rx="4" fill="rgba(123,129,243,0.14)" stroke="rgba(123,129,243,0.25)" strokeWidth="1.5" className="il-fade il-d3"/>
                  <rect x="132" y="68" width="56" height="5" rx="2" fill="rgba(255,255,245,0.22)"/>
                  <rect x="132" y="77" width="40" height="4" rx="2" fill="rgba(123,129,243,0.4)"/>
                  <rect x="124" y="106" width="92" height="40" rx="4" fill="rgba(123,129,243,0.08)" stroke="rgba(123,129,243,0.15)" strokeWidth="1" className="il-fade il-d3"/>
                  <rect x="132" y="114" width="48" height="5" rx="2" fill="rgba(255,255,245,0.15)"/>
                  <rect x="132" y="123" width="30" height="4" rx="2" fill="rgba(123,129,243,0.3)"/>

                  <rect x="236" y="36" width="104" height="240" rx="5" fill="rgba(255,255,245,0.02)" stroke="rgba(255,255,245,0.07)" strokeWidth="1" className="il-fade il-d3"/>
                  <text x="246" y="52" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="rgba(255,255,245,0.3)" letterSpacing=".08em">FECHADOS</text>
                  <rect x="296" y="43" width="20" height="14" rx="7" fill="rgba(34,197,94,0.2)"/>
                  <text x="302" y="53" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#22c55e">3</text>

                  <rect x="242" y="60" width="92" height="40" rx="4" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.2)" strokeWidth="1" className="il-fade il-d4"/>
                  <rect x="250" y="68" width="60" height="5" rx="2" fill="rgba(255,255,245,0.2)"/>
                  <rect x="250" y="77" width="42" height="4" rx="2" fill="rgba(34,197,94,0.3)"/>
                  <rect x="242" y="106" width="92" height="40" rx="4" fill="rgba(34,197,94,0.04)" stroke="rgba(34,197,94,0.12)" strokeWidth="1" className="il-fade il-d4"/>
                  <rect x="250" y="114" width="50" height="5" rx="2" fill="rgba(255,255,245,0.14)"/>

                  <path d="M108 80 L118 80" stroke="#7b81f3" strokeWidth="1.5" strokeDasharray="3 2" marker-end="url(#arr)" className="il-fade il-d4"/>

                  <rect x="0" y="284" width="160" height="16" rx="4" fill="rgba(255,255,245,0.04)" className="il-fade il-d5"/>
                  <text x="8" y="295" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.25)">Taxa conversão:</text>
                  <text x="100" y="295" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#7b81f3">+35%</text>
                  <rect x="170" y="284" width="170" height="16" rx="4" fill="rgba(255,255,245,0.04)" className="il-fade il-d5"/>
                  <text x="178" y="295" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.25)">Leads rastreados:</text>
                  <text x="296" y="295" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#22c55e">100%</text>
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
            <h2 className="reveal">Controle total<br />do seu funil de vendas.</h2>
            <p className="reveal">Visibilidade, automação e dados para nunca mais perder um lead qualificado por falta de follow-up ou organização.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-sliders', name: 'Implementação do CRM', desc: 'Configuração completa do CRM adaptado ao seu processo comercial: etapas do funil, campos personalizados, integrações e treinamento da equipe.' },
              { icon: 'fa-users', name: 'Gestão de Leads', desc: 'Captura, organização e qualificação automática de leads por fonte, canal e comportamento. Cada lead tem histórico completo de interações centralizado.' },
              { icon: 'fa-table-columns', name: 'Funil Kanban Visual', desc: 'Visualização clara de cada lead por etapa do funil — do primeiro contato ao fechamento. Sua equipe sabe exatamente o que fazer com cada oportunidade.' },
              { icon: 'fa-bell', name: 'Follow-up Automatizado', desc: 'Lembretes automáticos, mensagens de retomada e alertas baseados em tempo ou comportamento do lead. Nunca mais esquecer de um follow-up importante.' },
              { icon: 'fa-star', name: 'Gestão de Pós-Venda', desc: 'Fluxos de onboarding, acompanhamento e fidelização de clientes ativos. Transforme clientes em promotores com um relacionamento estruturado e contínuo.' },
              { icon: 'fa-chart-pie', name: 'Relatórios & Dashboards', desc: 'Dashboards em tempo real com taxa de conversão por etapa, tempo médio de fechamento, origem dos leads e desempenho individual da equipe comercial.' },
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
            <h2 className="reveal">Do diagnóstico à adoção real.</h2>
            <p className="reveal">Implementação estruturada para garantir que o CRM seja efetivamente usado — não apenas instalado.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Diagnóstico Comercial', desc: 'Mapeamos o processo de vendas atual, etapas do funil, volume de leads e gargalos. Identificamos onde as oportunidades estão sendo perdidas.' },
              { n: '02', title: 'Configuração & Integrações', desc: 'Configuramos o CRM com as etapas do funil, campos customizados e integrações com WhatsApp, Instagram, formulários e automações existentes.' },
              { n: '03', title: 'Treinamento da Equipe', desc: 'Capacitamos toda a equipe no uso do sistema. Criamos SOPs (procedimentos padrão) para uso diário e garantimos adoção real, não apenas teórica.' },
              { n: '04', title: 'Acompanhamento & Evolução', desc: 'Suporte contínuo, reuniões mensais de análise de métricas e evolução do sistema conforme o crescimento da sua operação comercial.' },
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
            <span className="section-label reveal">Resultados esperados</span>
            <h2 className="reveal">O que muda quando você tem<br />visibilidade real do funil.</h2>
            <p className="reveal">Resultados dos clientes que implementaram o CRM com a Dumah.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">20h</div>
              <div className="sp-result__label">economizadas por semana</div>
              <p>Ao automatizar follow-ups, agendamentos e registro de interações, sua equipe foca em vender — não em administrar planilhas.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">+35%</div>
              <div className="sp-result__label">taxa de conversão</div>
              <p>Com follow-up estruturado e visibilidade do funil, leads que antes esfriavam são retomados no momento certo — com contexto completo.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">100%</div>
              <div className="sp-result__label">rastreabilidade</div>
              <p>Você sabe exatamente de onde veio cada cliente, qual campanha gerou mais conversão e qual etapa tem maior queda de oportunidades.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter visibilidade total do seu funil de vendas?</h2>
              <p>Diagnóstico gratuito do seu processo comercial atual. Em 48h você recebe uma proposta com a configuração ideal do CRM para o seu negócio.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'CRM configurado para o seu processo', 'Treinamento completo da equipe', 'Suporte contínuo e evolução'].map((g) => (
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
              <ServiceContactForm textareaLabel="Como você gerencia seus leads hoje?" textareaPlaceholder="Ex: Planilha, WhatsApp, não tenho sistema, leads caem e não consigo acompanhar..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
