import { contact, site } from '@/content'

export function Footer() {
  return (
    <footer className="ln-footer">
      <span>© {new Date().getFullYear()} {site.name} · {contact.name}</span>
      <span>{contact.domain}</span>
    </footer>
  )
}
