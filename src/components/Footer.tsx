import { Building2, Mail, MapPin, Phone, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <img src={logo} alt="ACMED Logo" className="h-12 w-auto" />
            <p className="text-sm text-muted-foreground">
              Soluções completas em locação, vendas e serviços de equipamentos médicos hospitalares.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Links rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#inicio" className="text-muted-foreground hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-muted-foreground hover:text-primary transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#planos" className="text-muted-foreground hover:text-primary transition-colors">
                  Planos
                </a>
              </li>
              <li>
                <a href="#contato" className="text-muted-foreground hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contato</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:6733515791" className="hover:text-primary transition-colors">
                    (67) 3351-5791
                  </a>
                  <br />
                  <a href="https://wa.me/5567981149096" className="hover:text-primary transition-colors">
                    (67) 98114-9096
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:comercial@acmed.me" className="hover:text-primary transition-colors">
                  comercial@acmed.me
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Segunda a sexta: 08h às 17h</span>
              </li>
            </ul>
          </div>

          {/* Endereço */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Localização</h3>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <address className="not-italic">
                Rua Américo Dias Ferraz, 268<br />
                Bairro Jardim Colibri 1<br />
                Campo Grande - MS<br />
                CEP: 79071-092
              </address>
            </div>
          </div>
        </div>

        {/* Informações Legais */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>CNPJ: 36.817.053/0001-47</span>
            </div>
            <p className="text-center">
              © {new Date().getFullYear()} ACMED Locação, Vendas e Serviços LTDA. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
