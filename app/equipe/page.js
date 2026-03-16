import Link from 'next/link'
import Image from 'next/image'
import RevealWrapper from '@/components/RevealWrapper'

export const metadata = {
  title: 'Nossa Equipe — Dumah Tech',
  description: 'Conheça os especialistas por trás do Método Dumah — estratégia, tecnologia, design, growth e muito mais.',
}

const teamMembers = [
  {
    id: 'mayse',
    photo: '/assets/mayse.png',
    role: 'CEO & Diretora Comercial e de Estratégia',
    name: 'Mayse Araújo',
    desc: 'Mais de 19 anos de experiência em Marketing, Vendas e Gestão de Negócios. Jornalista (UFRN), MBA em Vendas e Alta Performance (PUCRS), especialista em Produtos Digitais. Consultora credenciada SEBRAE. Marketing estratégico e consultivo focado no crescimento de PMEs e profissionais liberais.',
  },
  {
    id: 'eduarda',
    photo: '/assets/eduarda.png',
    role: 'Diretora Criativa & Web Designer',
    name: 'Eduarda Cavalcante',
    desc: 'Designer (UFRN) especialista em Brand e Web Design. Cria identidades visuais que traduzem posicionamento em percepção imediata de valor. Sites, landing pages e sistemas visuais que unem estética, estratégia e resultado.',
  },
  {
    id: 'eduardo',
    photo: '/assets/eduardo.png',
    role: 'Diretor de Growth & Copywriting',
    name: 'Eduardo Aquino',
    desc: 'Jornalista (UFRN), especialista em Copywriting, SEO, estratégia de conteúdo e otimização de conversão (CRO). Une escrita criativa e jornalística a uma visão de Growth Marketing para posicionar, engajar e converter em cada etapa do funil.',
  },
  {
    id: 'cecilia',
    photo: '/assets/cecilia.png',
    role: 'Gestora de Marca & Social Media',
    name: 'Ana Cecília Araújo',
    desc: 'Comunicação e Marketing (UNP), com atuação estratégica em redes sociais — do Instagram ao TikTok. Transforma perfis em canais de autoridade com engajamento qualificado e posicionamento real. Domina tendências, monitora métricas e garante que cada publicação tenha propósito.',
  },
  {
    id: 'hudson',
    photo: '/assets/hudson.png',
    role: 'Engenheiro de Software & Arquiteto de Soluções em IA',
    name: 'Hudson Brendon',
    desc: 'Desenvolvedor de software sênior com mais de 15 anos de experiência — Magazine Luiza (Luiza Labs), Facily e Fintechs. CEO/Fundador da 99LabDev. Especialista em IA, automações, chatbots e integração de sistemas de marketing.',
  },
  {
    id: 'pedro',
    photo: '/assets/pedro.png',
    role: 'Assessor Jurídico & Financeiro',
    name: 'Pedro Saraiva',
    desc: 'Advogado especializado em Direito Tributário e Empresarial, com atuação voltada ao Compliance e LGPD. Responsável pela Gestão Financeira de contratos e pela Proteção de Dados da empresa e dos seus clientes.',
  },
]

export default function EquipePage() {
  return (
    <RevealWrapper>
      <section className="eq-hero" data-theme="dark">
        <div className="container">
          <Link href="/#quem-somos" className="eq-hero__back">← Voltar</Link>
          <span className="eq-hero__label">Nossa equipe</span>
          <h1>As pessoas por trás<br />do <span>Método Dumah.</span></h1>
          <p className="eq-hero__sub">Especialistas em estratégia, design, growth, tecnologia, direito e gestão — unidos por um propósito: entregar resultado real.</p>
        </div>
      </section>

      <section className="eq-section">
        <div className="container">
          <div className="eq-grid">
            {teamMembers.map((member) => (
              <div className="eq-card reveal" id={member.id} key={member.id}>
                <div className="eq-card__photo">
                  <Image src={member.photo} alt={member.name} width={400} height={533} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
                </div>
                <div className="eq-card__body">
                  <span className="eq-card__role">{member.role}</span>
                  <h2 className="eq-card__name">{member.name}</h2>
                  <div className="eq-card__divider"></div>
                  <p className="eq-card__desc">{member.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="eq-cta">
        <div className="container">
          <h2>Pronto para trabalhar com essa equipe?</h2>
          <p>Diagnóstico gratuito, sem compromisso. Nossa equipe entra em contato em até 24h.</p>
          <Link href="/#cta" className="btn btn--white btn--lg">Quero meu diagnóstico →</Link>
        </div>
      </section>
    </RevealWrapper>
  )
}
