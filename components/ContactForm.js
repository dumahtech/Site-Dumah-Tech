'use client'

import { useState } from 'react'

export default function ContactForm({ textareaLabel = 'Qual é o maior desafio do seu negócio hoje?', textareaPlaceholder = 'Ex: Dependo só de indicação, minha agenda não está cheia, preciso de mais leads qualificados...' }) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      e.target.reset()
    }, 4000)
  }

  return (
    <form className="cta-form" id="ctaForm" onSubmit={handleSubmit}>
      <div className="cf-row">
        <div className="cf-group">
          <label>Nome completo *</label>
          <input type="text" placeholder="Seu nome" required />
        </div>
        <div className="cf-group">
          <label>E-mail *</label>
          <input type="email" placeholder="seu@email.com" required />
        </div>
      </div>
      <div className="cf-row">
        <div className="cf-group">
          <label>WhatsApp</label>
          <input type="tel" placeholder="(00) 00000-0000" />
        </div>
        <div className="cf-group">
          <label>Cidade / Estado</label>
          <input type="text" placeholder="Ex: Natal / RN" />
        </div>
      </div>
      <div className="cf-group cf-full">
        <label>Qual é o seu perfil? *</label>
        <select required>
          <option value="">Selecione...</option>
          <optgroup label="Profissionais Liberais">
            <option>Médico(a)</option>
            <option>Dentista</option>
            <option>Advogado(a)</option>
            <option>Nutricionista</option>
            <option>Psicólogo(a)</option>
            <option>Fisioterapeuta</option>
            <option>Consultório (geral)</option>
            <option>Clínica</option>
            <option>Outro profissional liberal</option>
          </optgroup>
          <optgroup label="Empresas">
            <option>Pequena Empresa (PME)</option>
            <option>Média Empresa</option>
            <option>E-commerce</option>
            <option>Prestadora de Serviços</option>
            <option>Outro tipo de empresa</option>
          </optgroup>
        </select>
      </div>
      <div className="cf-group cf-full">
        <label>{textareaLabel}</label>
        <textarea rows="4" placeholder={textareaPlaceholder}></textarea>
      </div>
      <div className="cf-group cf-full">
        <button
          type="submit"
          className="btn btn--blue btn--lg btn--full"
          style={submitted ? { background: '#16a34a' } : {}}
          disabled={submitted}
        >
          {submitted ? 'Mensagem enviada! ✓' : 'Quero meu diagnóstico gratuito →'}
        </button>
        <p className="cf-disclaimer">Seus dados estão seguros. Não fazemos spam. Resposta em até 24h.</p>
      </div>
    </form>
  )
}
