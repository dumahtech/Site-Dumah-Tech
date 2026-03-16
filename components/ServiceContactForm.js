'use client'

import { useState } from 'react'

export default function ServiceContactForm({ textareaLabel = 'Qual é o maior desafio do seu negócio hoje?', textareaPlaceholder = '' }) {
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
      <div className="cf-group cf-full">
        <label>WhatsApp</label>
        <input type="tel" placeholder="(00) 00000-0000" />
      </div>
      <div className="cf-group cf-full">
        <label>{textareaLabel}</label>
        <textarea rows="3" placeholder={textareaPlaceholder}></textarea>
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
        <p className="cf-disclaimer">Seus dados estão seguros. Resposta em até 24h.</p>
      </div>
    </form>
  )
}
