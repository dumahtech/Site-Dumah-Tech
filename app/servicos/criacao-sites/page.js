import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Criação de Sites — Dumah Tech',
  description: 'Sites que convertem — não só que existem. Desenvolvemos com foco em UX, velocidade, SEO e geração de leads.',
}

export default function CriacaoSitesPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--light" data-theme="light">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back sp-back--dark reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Desenvolvimento Web</div>
              <h1 className="sp-hero__title reveal">Criação de<br /><span className="sp-hero__accent">Sites</span></h1>
              <p className="sp-hero__sub reveal">Sites que convertem — não só que existem. Desenvolvemos com foco em experiência do usuário, velocidade, SEO e geração de leads. Seu site trabalhando como vendedor 24h por dia.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost" style={{ color: 'var(--muted)', borderColor: 'var(--gray2)' }}>Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>5</strong>
                  <span>tipos de projeto</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>SEO + GEO</strong>
                  <span>incluídos</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>14 dias</strong>
                  <span>entrega média</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 290" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <rect x="0" y="0" width="340" height="240" rx="8" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d1"/>

                  <rect x="0" y="0" width="340" height="32" rx="8" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1"/>
                  <rect x="0" y="16" width="340" height="16" fill="rgba(38,67,191,0.1)"/>

                  <circle cx="18" cy="16" r="5" fill="rgba(38,67,191,0.25)" className="il-fade il-d1"/>
                  <circle cx="32" cy="16" r="5" fill="rgba(38,67,191,0.2)"  className="il-fade il-d1"/>
                  <circle cx="46" cy="16" r="5" fill="#2643bf" opacity=".3"   className="il-fade il-d1"/>

                  <rect x="64" y="9" width="200" height="14" rx="7" fill="rgba(38,67,191,0.12)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".3" className="il-fade il-d2"/>
                  <text x="80" y="19" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".5">dumahtech.com.br</text>

                  <rect x="278" y="8" width="54" height="16" rx="8" fill="#2643bf" opacity=".8" className="il-fade il-d3"/>
                  <text x="286" y="19" fontFamily="Inter,sans-serif" fontSize="7.5" fontWeight="700" fill="#fffff5">98 / 100</text>

                  <rect x="12" y="40" width="316" height="18" rx="3" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-fade il-d2"/>
                  <rect x="20"  y="45" width="40" height="8" rx="2" fill="#2643bf" opacity=".18"/>
                  <rect x="210" y="45" width="22" height="8" rx="2" fill="rgba(38,67,191,0.12)"/>
                  <rect x="238" y="45" width="22" height="8" rx="2" fill="rgba(38,67,191,0.12)"/>
                  <rect x="266" y="45" width="22" height="8" rx="2" fill="rgba(38,67,191,0.12)"/>
                  <rect x="294" y="43" width="28" height="12" rx="6" fill="#2643bf" opacity=".35"/>

                  <rect x="12" y="66" width="316" height="72" rx="4" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".15" className="il-fade il-d2"/>
                  <rect x="24"  y="76" width="120" height="10" rx="3" fill="rgba(38,67,191,0.2)"/>
                  <rect x="24"  y="90" width="80"  height="6"  rx="3" fill="rgba(38,67,191,0.12)"/>
                  <rect x="24"  y="100" width="60" height="6"  rx="3" fill="rgba(38,67,191,0.08)"/>
                  <rect x="24"  y="112" width="72" height="16" rx="8" fill="#2643bf" opacity=".35"/>

                  <rect x="186" y="72" width="134" height="58" rx="4" fill="rgba(38,67,191,0.1)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".2"/>
                  <line x1="186" y1="72"  x2="320" y2="130" stroke="#2643bf" strokeWidth="1" strokeOpacity=".06"/>
                  <line x1="320" y1="72"  x2="186" y2="130" stroke="#2643bf" strokeWidth="1" strokeOpacity=".06"/>

                  <rect x="12"  y="146" width="98" height="64" rx="4" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-fade il-d3"/>
                  <rect x="122" y="146" width="98" height="64" rx="4" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1.2" strokeOpacity=".3" className="il-fade il-d4"/>
                  <rect x="232" y="146" width="96" height="64" rx="4" fill="rgba(38,67,191,0.06)" stroke="#2643bf" strokeWidth="1" strokeOpacity=".2" className="il-fade il-d5"/>

                  <rect x="20"  y="155" width="82" height="6"  rx="3" fill="rgba(38,67,191,0.15)"/>
                  <rect x="20"  y="165" width="60" height="5"  rx="2" fill="rgba(38,67,191,0.08)"/>
                  <rect x="20"  y="174" width="70" height="5"  rx="2" fill="rgba(38,67,191,0.06)"/>
                  <rect x="130" y="155" width="82" height="6"  rx="3" fill="rgba(38,67,191,0.18)"/>
                  <rect x="130" y="165" width="64" height="5"  rx="2" fill="rgba(38,67,191,0.1)"/>
                  <rect x="240" y="155" width="80" height="6"  rx="3" fill="rgba(38,67,191,0.15)"/>
                  <rect x="240" y="165" width="56" height="5"  rx="2" fill="rgba(38,67,191,0.08)"/>

                  <rect x="0" y="250" width="160" height="36" rx="6" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="12" y="264" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".4" letterSpacing=".1em">POSIÇÃO GOOGLE</text>
                  <text x="12" y="279" fontFamily="Inter,sans-serif" fontSize="14" fontWeight="800" fill="#2643bf">#1</text>

                  <rect x="172" y="250" width="168" height="36" rx="6" fill="rgba(38,67,191,0.08)" stroke="#2643bf" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="184" y="264" fontFamily="Inter,sans-serif" fontSize="8" fill="#2643bf" opacity=".4" letterSpacing=".1em">GEO READY</text>
                  <text x="184" y="279" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#2643bf">ChatGPT ✓ Perplexity ✓</text>

                  <circle cx="22" cy="222" r="3" fill="#2643bf" opacity=".35" className="il-fade il-d4"/>
                  <circle cx="22" cy="222" r="6" stroke="#2643bf" strokeWidth="1" opacity=".12" style={{animation:'il-ping 2.5s ease-out infinite',animationDelay:'.5s'}}/>
                  <text x="32" y="226" fontFamily="Inter,sans-serif" fontSize="7" fill="#2643bf" opacity=".35">Formulário integrado ao CRM</text>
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
            <h2 className="reveal">Do wireframe ao go live.<br />Com estratégia em cada etapa.</h2>
            <p className="reveal">Não entregamos apenas design bonito — entregamos uma máquina de conversão que trabalha pelo seu negócio.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-building', name: 'Sites Institucionais', desc: 'Sites completos que apresentam sua empresa, serviços, equipe e diferenciais com design profissional, responsivo e otimizado para captura de contatos.' },
              { icon: 'fa-bullseye', name: 'Landing Pages', desc: 'Páginas de destino focadas em uma única ação — capturar leads, agendar consultas ou vender. Estrutura de conversão testada com copy persuasivo.' },
              { icon: 'fa-file-invoice', name: 'Sales Pages', desc: 'Páginas de venda longas com estrutura de copy, prova social, objeções respondidas e CTAs estratégicos para vender serviços de alto ticket.' },
              { icon: 'fa-magnifying-glass', name: 'SEO On-Page', desc: 'Otimização técnica completa: meta tags, headings, velocidade de carregamento, Core Web Vitals, sitemap e estrutura para ranquear no Google.' },
              { icon: 'fa-robot', name: 'GEO — Otimização para IA', desc: 'Estrutura do conteúdo otimizada para aparecer nas respostas de IAs como ChatGPT e Google SGE. A nova fronteira do SEO — e poucos fazem isso.' },
              { icon: 'fa-mobile-screen', name: 'UX / UI', desc: 'Design centrado no usuário: arquitetura da informação, hierarquia visual, micro-interações e jornada do visitante projetada para reduzir fricção e aumentar conversão.' },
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
            <h2 className="reveal">Do briefing ao go live.</h2>
            <p className="reveal">Processo estruturado em 4 etapas para entregar um site que converte — não apenas um site que existe.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Briefing & Estratégia', desc: 'Entendemos os objetivos de negócio, público-alvo, concorrentes e jornada do cliente. Definimos a estrutura e o objetivo de conversão antes de qualquer design.' },
              { n: '02', title: 'Wireframe & Copy', desc: 'Criamos a estrutura de páginas (wireframe) com hierarquia de informações e desenvolvemos o copy de cada seção — texto pensado para converter, não para decorar.' },
              { n: '03', title: 'Design & Desenvolvimento', desc: 'Design aplicado e desenvolvimento com código limpo, responsivo e rápido. Integração com formulários, pixel de rastreamento e ferramentas de analytics.' },
              { n: '04', title: 'Revisão & Go Live', desc: 'Rodada de revisões com o cliente, testes em todos os dispositivos, configuração de SEO técnico e publicação. Site no ar com todos os acessos entregues.' },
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
            <span className="section-label reveal">O que muda</span>
            <h2 className="reveal">O que um site estratégico<br />faz pelo seu negócio.</h2>
            <p className="reveal">Diferença entre ter um site e ter um sistema de captação de leads rodando 24h.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">+60%</div>
              <div className="sp-result__label">tempo no site</div>
              <p>UX bem estruturado aumenta o tempo que o visitante passa no site e reduz a taxa de rejeição — dando mais tempo para convencer e converter.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">automático</div>
              <div className="sp-result__label">gerador de leads</div>
              <p>Com formulários integrados ao CRM e automações, cada lead captado pelo site já entra automaticamente no funil de qualificação.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">Google</div>
              <div className="sp-result__label">pronto para ranquear</div>
              <p>SEO técnico configurado desde o primeiro dia. Seu site começa a trabalhar para aparecer organicamente para quem busca o que você oferece.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter um site que vende enquanto você duerme?</h2>
              <p>Diagnóstico gratuito do seu site atual (ou briefing se você não tem). Em 48h você recebe uma proposta com a estrutura ideal para seu negócio.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Proposta personalizada em até 48h', 'SEO técnico configurado desde o início', 'Integração com CRM e automações'].map((g) => (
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
              <ServiceContactForm textareaLabel="Você já tem um site? O que precisa melhorar?" textareaPlaceholder="Ex: Site desatualizado, não apareço no Google, não capta leads, preciso de landing page..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
