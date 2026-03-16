import Link from 'next/link'
import RevealWrapper from '@/components/RevealWrapper'
import ServiceContactForm from '@/components/ServiceContactForm'

export const metadata = {
  title: 'Branding & Identidade Visual — Dumah Tech',
  description: 'Não criamos logo — criamos identidade. Um sistema completo de branding que comunica quem você é antes de você abrir a boca.',
}

export default function BrandingPage() {
  return (
    <RevealWrapper>
      <section className="sp-hero sp-hero--dark" data-theme="dark">
        <div className="container">
          <div className="sp-hero__inner">
            <div className="sp-hero__content">
              <Link href="/#servicos" className="sp-back reveal">← Todos os serviços</Link>
              <div className="sp-hero__cat reveal"><span className="sp-hero__cat-dot"></span>Identidade &amp; Posicionamento</div>
              <h1 className="sp-hero__title reveal">Branding &amp;<br /><span className="sp-hero__accent">Universo de Marca</span></h1>
              <p className="sp-hero__sub reveal">Sua marca que é lembrada. Que posiciona. Que vende. Não criamos logo — criamos identidade. Um sistema completo que comunica quem você é antes de você abrir a boca.</p>
              <div className="sp-hero__ctas reveal">
                <Link href="/#cta" className="btn btn--blue btn--lg">Quero meu diagnóstico →</Link>
                <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" className="btn btn--ghost">Falar no WhatsApp</a>
              </div>
              <div className="sp-hero__stats reveal">
                <div className="sp-stat">
                  <strong>6</strong>
                  <span>frentes de identidade</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>brandbook</strong>
                  <span>completo e aplicável</span>
                </div>
                <div className="sp-stat-sep"></div>
                <div className="sp-stat">
                  <strong>∞</strong>
                  <span>consistência de marca</span>
                </div>
              </div>
            </div>
            <div className="sp-hero__visual reveal" aria-hidden="true">
              <div className="il">
                <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <line x1="68"  y1="20" x2="68"  y2="190" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="136" y1="20" x2="136" y2="190" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="204" y1="20" x2="204" y2="190" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="20" y1="76"  x2="270" y2="76"  stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>
                  <line x1="20" y1="134" x2="270" y2="134" stroke="rgba(255,255,245,0.06)" strokeWidth="1"/>

                  <rect x="88" y="38" width="96" height="96" rx="4" fill="none" stroke="rgba(255,255,245,0.15)" strokeWidth="1" className="il-line" style={{D:'384',animationDelay:'.0s'}}/>

                  <rect x="96" y="46" width="40" height="40" rx="3" fill="rgba(123,129,243,0.22)" stroke="#7b81f3" strokeWidth="1" className="il-fade il-d2"/>
                  <rect x="136" y="46" width="40" height="40" rx="3" fill="rgba(123,129,243,0.1)"  stroke="#7b81f3" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d3"/>
                  <rect x="96" y="86" width="40" height="40" rx="3" fill="rgba(123,129,243,0.1)"  stroke="#7b81f3" strokeWidth="1" strokeOpacity=".4" className="il-fade il-d3"/>
                  <rect x="136" y="86" width="40" height="40" rx="3" fill="rgba(123,129,243,0.3)"  stroke="#7b81f3" strokeWidth="1.5" className="il-fade il-d4"/>

                  <line x1="136" y1="46" x2="136" y2="126" stroke="rgba(255,255,245,0.08)" strokeWidth="1"/>
                  <line x1="96"  y1="86" x2="176" y2="86"  stroke="rgba(255,255,245,0.08)" strokeWidth="1"/>

                  <circle cx="96"  cy="46"  r="3" fill="#7b81f3" opacity=".6" className="il-fade il-d2"/>
                  <circle cx="176" cy="46"  r="3" fill="#7b81f3" opacity=".6" className="il-fade il-d2"/>
                  <circle cx="96"  cy="126" r="3" fill="#7b81f3" opacity=".6" className="il-fade il-d3"/>
                  <circle cx="176" cy="126" r="3" fill="#7b81f3" opacity=".6" className="il-fade il-d4"/>

                  <text x="20" y="158" fontFamily="Inter,sans-serif" fontSize="20" fontWeight="700" fill="rgba(255,255,245,0.22)" className="il-fade il-d3">Aa</text>
                  <text x="68" y="156" fontFamily="Inter,sans-serif" fontSize="15" fontWeight="600" fill="rgba(255,255,245,0.15)" className="il-fade il-d4">Aa</text>
                  <text x="106" y="154" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="500" fill="rgba(255,255,245,0.1)" className="il-fade il-d4">Aa</text>
                  <line x1="20" y1="162" x2="270" y2="162" stroke="rgba(255,255,245,0.08)" strokeWidth="1"/>

                  <circle cx="22"  cy="180" r="11" fill="#7b81f3" className="il-fade il-d4"/>
                  <circle cx="50"  cy="180" r="11" fill="#2643bf" className="il-fade il-d4"/>
                  <circle cx="78"  cy="180" r="11" fill="rgba(255,255,245,0.15)" stroke="rgba(255,255,245,0.15)" strokeWidth="1" className="il-fade il-d5"/>
                  <circle cx="106" cy="180" r="11" fill="rgba(255,255,245,0.07)" stroke="rgba(255,255,245,0.1)" strokeWidth="1" className="il-fade il-d5"/>
                  <circle cx="134" cy="180" r="11" fill="rgba(255,255,245,0.04)" stroke="rgba(255,255,245,0.08)" strokeWidth="1" className="il-fade il-d5"/>

                  <text x="14"  y="200" fontFamily="Inter,sans-serif" fontSize="6" fill="#7b81f3" opacity=".7">#7b81f3</text>
                  <text x="40"  y="200" fontFamily="Inter,sans-serif" fontSize="6" fill="#2643bf" opacity=".7">#2643bf</text>

                  <rect x="208" y="158" width="72" height="96" rx="4" fill="rgba(123,129,243,0.08)" stroke="rgba(123,129,243,0.2)" strokeWidth="1" className="il-fade il-d4"/>
                  <rect x="216" y="166" width="56" height="6" rx="3" fill="rgba(255,255,245,0.12)"/>
                  <rect x="216" y="176" width="36" height="4" rx="2" fill="rgba(255,255,245,0.07)"/>
                  <rect x="216" y="196" width="56" height="36" rx="3" fill="rgba(123,129,243,0.12)"/>
                  <text x="226" y="220" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#7b81f3" opacity=".6">BRAND</text>
                  <text x="222" y="230" fontFamily="Inter,sans-serif" fontSize="7" fill="rgba(255,255,245,0.25)">BOOK</text>
                  <rect x="216" y="237" width="56" height="4" rx="2" fill="rgba(255,255,245,0.06)"/>
                  <rect x="216" y="245" width="40" height="4" rx="2" fill="rgba(255,255,245,0.04)"/>

                  <text x="208" y="268" fontFamily="Inter,sans-serif" fontSize="7" fill="rgba(255,255,245,0.2)" fontWeight="600" letterSpacing=".1em">MANUAL IV</text>

                  <rect x="20" y="212" width="178" height="38" rx="6" fill="rgba(123,129,243,0.08)" stroke="rgba(123,129,243,0.2)" strokeWidth="1" className="il-fade il-d5"/>
                  <text x="32" y="228" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" fill="#7b81f3">Identidade estratégica</text>
                  <text x="32" y="243" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,245,0.3)">que posiciona antes de falar</text>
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
            <h2 className="reveal">Marca completa. Do conceito<br />à aplicação consistente.</h2>
            <p className="reveal">Cada elemento da sua identidade pensado estrategicamente para comunicar o valor que você entrega — com consistência em todos os pontos de contato.</p>
          </div>
          <div className="sp-items-grid">
            {[
              { icon: 'fa-pen-ruler', name: 'Design de Marca', desc: 'Criação do logo e sistema de identidade visual completo: variações, versões monocromáticas, usos corretos e incorretos, proporções e espaçamentos.' },
              { icon: 'fa-rotate', name: 'Rebranding', desc: 'Atualização estratégica de marcas existentes — sem perder o histórico da empresa, mas comunicando modernidade e alinhamento ao posicionamento atual.' },
              { icon: 'fa-book', name: 'Manual de Identidade Visual', desc: 'Documento técnico completo com todas as regras de aplicação da marca: cores, tipografia, espaçamentos, fundos permitidos e proibições de uso.' },
              { icon: 'fa-file-lines', name: 'Brandbook Completo', desc: 'Documento estratégico e criativo com propósito, posicionamento, personalidade, arquétipos, tom de voz e exemplos de aplicação em diferentes contextos.' },
              { icon: 'fa-tag', name: 'Naming', desc: 'Criação ou validação do nome da marca com análise de disponibilidade, sonoridade, memorabilidade e alinhamento ao posicionamento desejado.' },
              { icon: 'fa-palette', name: 'Universo Verbal & Visual', desc: 'Definição do tom de voz, vocabulário da marca, conceitos visuais, padrões de comunicação e diretrizes para aplicação em todas as plataformas.' },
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
            <h2 className="reveal">Da imersão à entrega.</h2>
            <p className="reveal">Processo estratégico que garante uma marca com propósito — não apenas bonita, mas eficaz.</p>
          </div>
          <div className="sp-steps">
            {[
              { n: '01', title: 'Imersão & Briefing', desc: 'Sessão aprofundada para entender o negócio, público, concorrentes, valores e onde a marca quer chegar. Definimos o posicionamento antes de qualquer pixel.' },
              { n: '02', title: 'Pesquisa & Conceito', desc: 'Pesquisa de referências, análise de concorrentes e desenvolvimento do conceito criativo que vai orientar todas as decisões visuais e verbais.' },
              { n: '03', title: 'Criação & Refinamento', desc: 'Apresentação das propostas de logo e identidade com justificativa estratégica. Duas rodadas de refinamento incluídas até o resultado final aprovado.' },
              { n: '04', title: 'Entrega & Brandbook', desc: 'Todos os arquivos em formatos necessários + Brandbook/MIV completo documentado. Sua marca entregue para ser aplicada com consistência por qualquer pessoa.' },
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
            <h2 className="reveal">O impacto de uma marca<br />estratégica no seu negócio.</h2>
            <p className="reveal">Branding não é custo — é investimento que multiplica o valor percebido em todos os seus canais.</p>
          </div>
          <div className="sp-results__grid">
            <div className="sp-result reveal">
              <div className="sp-result__num">percepção</div>
              <div className="sp-result__label">de valor aumentada</div>
              <p>Clientes pagam mais por marcas que transmitem profissionalismo e confiança. Sua identidade comunica qualidade antes da primeira conversa.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">consistência</div>
              <div className="sp-result__label">em todos os canais</div>
              <p>Com Brandbook e MIV, qualquer pessoa da equipe — ou agência parceira — aplica sua marca corretamente em qualquer contexto.</p>
            </div>
            <div className="sp-result reveal">
              <div className="sp-result__num">diferenciação</div>
              <div className="sp-result__label">no mercado</div>
              <p>Em mercados saturados, a marca é o diferencial. Uma identidade única e estratégica faz você ser lembrado — não apenas mais um do segmento.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-cta" data-theme="dark">
        <div className="container">
          <div className="sp-cta__inner">
            <div className="sp-cta__left reveal">
              <span className="section-label section-label--light">Próximo passo</span>
              <h2>Pronto para ter uma marca que posiciona antes mesmo de você falar?</h2>
              <p>Diagnóstico gratuito da sua marca atual. Em 48h você recebe uma análise com o que pode ser melhorado e como seria o processo de criação ou rebranding.</p>
              <div className="sp-cta__garantias">
                {['Diagnóstico gratuito e sem compromisso', 'Proposta personalizada em até 48h', 'Processo com justificativa estratégica', 'Entrega com Brandbook e arquivos completos'].map((g) => (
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
              <ServiceContactForm textareaLabel="Qual é o maior desafio com a identidade da sua marca hoje?" textareaPlaceholder="Ex: Logo desatualizado, falta de consistência visual, não tenho identidade definida..." />
            </div>
          </div>
        </div>
      </section>
    </RevealWrapper>
  )
}
