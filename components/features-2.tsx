import {
  Cable,
  Code,
  Contrast,
  MonitorSmartphone,
  SquareDashedMousePointer,
  Zap
} from "lucide-react";

const features = [
  {
    title: "Ortodoncia y Ortopedia Maxilofacial",
    description:
      "Aprenderás a: Utilizar aparatos fijos (brackets) y removibles, técnicas de alineadores transparentes, y manejar el crecimiento facial en niños para lograr una estética y función óptimas.",
    icon: Zap
  },
  {
    title: "Endodoncia",
    description:
      "Aprenderás a: Realizar tratamientos de conducto complejos, retratamientos, cirugías periapicales y manejo del dolor dental agudo.",
    icon: SquareDashedMousePointer
  },
  {
    title: "Periodoncia",
    description:
      "Aprenderás a: Realizar cirugías periodontales, injertos de encía y hueso, procedimientos estéticos de alargamiento de corona, y el manejo de implantes dentales.",
    icon: Code
  },
  {
    title: "Prótesis Dental (Prostodoncia)",
    description:
      "Aprenderás a: Diseñar y colocar prótesis fijas (coronas, puentes), prótesis removibles y prótesis sobre implantes.",
    icon: MonitorSmartphone
  },
  {
    title: "Odontopediatría",
    description:
      "Aprenderás a: Brindar atención dental integral a niños, incluyendo prevención, diagnóstico y tratamiento de enfermedades bucales.",
    icon: Contrast
  },
  {
    title: "Cirugía Oral y Maxilofacial",
    description:
      "Aprenderás a: Realizar procedimientos quirúrgicos en la cavidad oral y estructuras maxilofaciales, incluyendo extracciones dentales complejas y tratamiento de traumatismos.",
    icon: Cable
  }
];

const Careers = () => {
  return (
    <div className="mx-auto flex max-w-screen-xl flex-col px-6 py-12 sm:py-14">
      <h2 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
        Especialízate hoy sin pretextos.
      </h2>
      <p className="mt-3 text-center text-xl sm:text-2xl">
        Crece profesionalmente con una Especialidad en CEO, conoce nuestra oferta de Posgrados:
      </p>

      <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-muted/30 border-border/50 rounded-lg border px-5 py-7"
          >
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 dark:bg-primary/15 text-primary flex h-8 w-8 items-center justify-center rounded-lg">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
            </div>
            <p className="mt-4 text-base tracking-wide">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Careers;