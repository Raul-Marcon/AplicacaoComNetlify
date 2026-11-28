import { useState } from 'react'
import { APP_NAME } from '../config.js'

const messages = {
  success: 'Mensagem enviada! Confira o painel do Netlify e o seu e-mail.',
  error: 'Não foi possível enviar. O envio só funciona no site publicado no Netlify, com a detecção de formulários ativada.',
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      form.reset()
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <section id="contato" className="section">
      <div className="container container--narrow">
        <h2>Envie um teste</h2>
        <form name="contato" method="POST" className="form" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="contato" />
          <input type="hidden" name="subject" value={`Novo contato pelo ${APP_NAME}`} />
          <p hidden>
            <label>Não preencha: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>

          <label>
            Nome
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            E-mail
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Mensagem
            <textarea name="message" rows="5" required />
          </label>

          <button type="submit" className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando...' : 'Enviar'}
          </button>

          <p role="status" className={`form__status form__status--${status}`}>
            {messages[status]}
          </p>
        </form>
      </div>
    </section>
  )
}
