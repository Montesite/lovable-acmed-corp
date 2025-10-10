import { Target, Lightbulb, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Visão",
      description:
        "Ser referência no mercado de locação, vendas e serviços, reconhecida pela qualidade, inovação e confiança, contribuindo para o crescimento sustentável de nossos clientes e parceiros.",
    },
    {
      icon: Lightbulb,
      title: "Missão",
      description:
        "Oferecer soluções completas em locação, vendas e serviços, com atendimento ágil, produtos de qualidade e suporte especializado, garantindo eficiência e segurança para nossos clientes em todos os projetos.",
    },
    {
      icon: Award,
      title: "Valores",
      description:
        "Compromisso, qualidade, inovação, segurança, sustentabilidade e parceria. Trabalhamos com ética, responsabilidade e excelência, priorizando relacionamentos duradouros baseados em confiança e respeito.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Sobre a ACMED
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A ACMED Locação, Vendas e Serviços LTDA nasceu com o propósito de
            oferecer soluções completas e confiáveis em locação, vendas e
            serviços. Desde o início, trabalhamos para ser mais que
            fornecedores: buscamos ser parceiros de confiança, entregando
            qualidade, segurança e eficiência em cada projeto.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <Card
              key={index}
              className="border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-card"
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-center mb-4 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Company Story */}
        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-md">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
            Nossa história
          </h3>
          <p className="text-muted-foreground text-center leading-relaxed max-w-4xl mx-auto text-lg">
            Com uma equipe qualificada e comprometida, a ACMED se consolida
            como referência no mercado, unindo experiência, inovação e
            credibilidade para apoiar o crescimento de seus clientes e
            parceiros. Atuamos na área hospitalar com fornecimento de
            equipamentos médicos, locação de equipamentos de alto custo e
            prestação de serviços especializados em manutenção, calibração e
            consultoria em engenharia clínica.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
