import { APP_NAME } from '../config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {APP_NAME}. Página de testes.</p>
    </footer>
  )
}
