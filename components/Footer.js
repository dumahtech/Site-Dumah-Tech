import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Image src="/logo-dumah-branco.svg" alt="Dumah Tech" width={100} height={24} style={{ height: '24px', width: 'auto', marginBottom: '0.9rem' }} />
            <p>Estratégia, tecnologia e execução.<br />Tudo em um só lugar.</p>
            <div className="footer__social">
              <a href="https://instagram.com/dumahtech" target="_blank" rel="noopener" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://linkedin.com/company/dumahtech" target="_blank" rel="noopener" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>
          <div className="footer__links">
            <div className="footer__col">
              <h4>Serviços</h4>
              <ul>
                <li><Link href="/servicos/redes-sociais">Redes Sociais</Link></li>
                <li><Link href="/servicos/trafego-pago">Tráfego Pago</Link></li>
                <li><Link href="/servicos/automacoes-ia">Automações &amp; IA</Link></li>
                <li><Link href="/servicos/crm">CRM</Link></li>
                <li><Link href="/servicos/branding">Branding</Link></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Mais serviços</h4>
              <ul>
                <li><Link href="/servicos/vendas">Vendas</Link></li>
                <li><Link href="/servicos/criacao-sites">Criação de Sites</Link></li>
                <li><Link href="/servicos/audiovisual">Audiovisual</Link></li>
                <li><Link href="/servicos/consultoria">Consultoria</Link></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Contato</h4>
              <ul>
                <li><a href="mailto:contato@dumahtech.com.br">contato@dumahtech.com.br</a></li>
                <li><a href="https://api.whatsapp.com/send?phone=5584996578558" target="_blank" rel="noopener">WhatsApp</a></li>
                <li><a href="https://instagram.com/dumahtech" target="_blank" rel="noopener">@dumahtech</a></li>
                <li><a href="https://linkedin.com/company/dumahtech" target="_blank" rel="noopener">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__address">
          <span><i className="fa-solid fa-location-dot"></i></span>
          <span>Seaway Shopping · Av. Eng. Roberto Freire, 1962 — Loja 13 · Capim Macio, Natal/RN</span>
        </div>
        <div className="footer__bottom">
          <p>© 2025 Dumah Tech. Todos os direitos reservados.</p>
          <p>Credenciada SEBRAE · Atendimento nacional</p>
        </div>
      </div>
    </footer>
  )
}
