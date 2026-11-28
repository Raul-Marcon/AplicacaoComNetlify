import { APP_NAME } from '../config.js'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__content">
        <a href="#inicio" className="logo">
          <img src="/favicon.svg" alt="" width="32" height="32" />
          {APP_NAME}
        </a>
        <nav className="nav" aria-label="Principal">
          <a href="#recursos">Recursos</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  )
}
