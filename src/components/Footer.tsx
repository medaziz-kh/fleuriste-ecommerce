import { Flower2, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flower2 className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-bold text-foreground">
                Fleuriste
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Votre fleuriste en ligne pour des bouquets élégants et des arrangements 
              floraux personnalisés. Livraison rapide et soignée.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">
              Liens rapides
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#accueil"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  Accueil
                </a>
              </li>
              <li>
                <a
                  href="#produits"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  Produits
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  Catégories
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  +33 1 23 45 67 89
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  contact@fleuriste.fr
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <span className="text-sm text-muted-foreground">
                  123 Rue des Fleurs<br />
                  75001 Paris, France
                </span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">
              Suivez-nous
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Fleuriste. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

