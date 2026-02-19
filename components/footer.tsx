import Link from "next/link"

const navigation = {
  company: [
    { name: "About", href: "#about" },
    { name: "Process", href: "#process" },
    { name: "Industries", href: "#industries" },
    { name: "Tech Stack", href: "#tech" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-bold text-primary">
              kerno.in
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Transform your business operations with intelligent AI automation. Enterprise-grade solutions for businesses of all sizes.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="mailto:surya@kerno.in" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  surya@kerno.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
