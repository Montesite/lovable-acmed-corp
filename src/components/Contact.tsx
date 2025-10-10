import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefones",
      items: [
        {
          label: "(67) 98114-9096",
          href: "https://wa.me/5567981149096",
          isWhatsApp: true,
        },
        { label: "(67) 3351-5791", href: "tel:+556733515791" },
      ],
    },
    {
      icon: Mail,
      title: "E-mail",
      items: [{ label: "comercial@acmed.me", href: "mailto:comercial@acmed.me" }],
    },
    {
      icon: MapPin,
      title: "Endereço",
      items: [
        {
          label:
            "Rua Américo Dias Ferraz, 268, Bairro Jardim Colibri 1, Campo Grande - MS - 79071-092",
          href: "https://maps.google.com/?q=Rua+Américo+Dias+Ferraz,+268,+Campo+Grande,+MS",
        },
      ],
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      items: [{ label: "Segunda a sexta: 08h às 17h", href: null }],
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Entre em contato
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Estamos prontos para atender você. Entre em contato e descubra como
            podemos ajudar!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <Card
              key={index}
              className="border-2 border-border hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.items.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.isWhatsApp ? "_blank" : undefined}
                          rel={item.isWhatsApp ? "noopener noreferrer" : undefined}
                          className="text-muted-foreground hover:text-primary transition-colors inline-block"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{item.label}</p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Card */}
        <Card className="bg-primary text-primary-foreground border-0 shadow-lg">
          <CardContent className="p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Pronto para começar?
            </h3>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco agora mesmo e solicite um orçamento
              personalizado para suas necessidades
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-white text-primary hover:bg-white/90 shadow-lg"
              >
                <a
                  href="https://wa.me/5567981149096"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                asChild
                className="bg-white/10 text-white border-2 border-white/60 hover:bg-white hover:text-primary backdrop-blur-sm"
              >
                <a href="mailto:comercial@acmed.me">
                  <Mail className="mr-2 h-5 w-5" />
                  E-mail
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Company Info */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            ACMED Locação, Vendas e Serviços LTDA
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            CNPJ: 36.817.053/0001-47
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
