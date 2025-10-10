import { ShoppingCart, RefreshCw, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: ShoppingCart,
      title: "Venda de equipamentos e produtos hospitalares",
      items: [
        "Ventilador pulmonar",
        "Aparelho de anestesia",
        "Monitor multiparâmetro",
        "Cardioversor/desfibrilador",
        "Eletrocardiógrafo",
        "Aspirador cirúrgico",
        "Incubadora e umidificador",
        "Sistema de alto fluxo",
        "Bisturi elétrico",
        "Baterias e acessórios para equipamentos hospitalares",
        "Telas/display para equipamentos médicos",
        "Sensores de oxigênio",
        "Acessórios para anestesia, cardiologia, resgate, home care",
        "Móveis hospitalares",
      ],
    },
    {
      icon: RefreshCw,
      title: "Locação de equipamentos",
      items: [
        "Aluguel de equipamentos de alto custo",
        "Planos flexíveis (curto, médio e longo prazo)",
        "Substituição rápida em caso de manutenção",
        "Redução de investimento inicial",
        "Locação de analisadores e simuladores",
        "Equipamentos para hospitais, clínicas e home care",
      ],
    },
    {
      icon: Wrench,
      title: "Prestação de serviços especializados",
      items: [
        "Manutenção preventiva e corretiva",
        "Calibração com emissão de certificado",
        "Ensaio de segurança elétrica",
        "Reparo e instalação de equipamentos",
        "Engenharia clínica",
        "Treinamento técnico para equipes",
        "Consultoria em uso de tecnologias",
        "Suporte técnico especializado",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos serviços
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Soluções completas para atender todas as necessidades do mercado
            hospitalar com qualidade e segurança
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-2 border-border hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start text-muted-foreground"
                    >
                      <span className="inline-block w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
