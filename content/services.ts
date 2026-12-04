export type ServiceId = "web" | "api" | "cloud" | "redteam" | "retest";

export type Service = {
  id: ServiceId;
  code: string;
  name: string;
  title: string;
  sub: string;
  lead: string;
  focus: [string, string, string];
  color: string;
  rgb: string;
};

export const services: Service[] = [
  {
    id: "web", code: "01", name: "Web", title: "Aplicaciones web",
    sub: "Pentesting de aplicaciones web",
    lead: "Pruebas manuales sobre lógica de negocio, autenticación y control de acceso, más allá de lo que detecta un escáner.",
    focus: [
      "IDOR, escalamiento horizontal y vertical, aislamiento entre tenants.",
      "Flujos de pago, cupones, estados y condiciones de carrera.",
      "SSO, MFA, recuperación de cuenta y gestión de tokens.",
    ],
    color: "#FF5A00", rgb: "255 90 0",
  },
  {
    id: "api", code: "02", name: "API", title: "APIs REST y GraphQL",
    sub: "REST y GraphQL",
    lead: "Revisamos cada endpoint con roles reales y documentación o tráfico capturado como base.",
    focus: [
      "BOLA y BFLA probados con matrices de rol.",
      "Campos sensibles, mass assignment y respuestas verbosas.",
      "Rate limiting, enumeración y consumo de recursos sin DoS.",
    ],
    color: "#FFC800", rgb: "255 200 0",
  },
  {
    id: "cloud", code: "03", name: "Cloud", title: "Infraestructura AWS",
    sub: "Seguridad en AWS",
    lead: "Evaluación de configuración y rutas de escalamiento en IAM, red y datos, sin pruebas destructivas.",
    focus: [
      "Políticas permisivas, roles asumibles y escalamiento de privilegios.",
      "Buckets, snapshots, security groups y endpoints abiertos.",
      "IMDS, variables de entorno y credenciales en repositorios.",
    ],
    color: "#00F0C8", rgb: "0 240 200",
  },
  {
    id: "redteam", code: "04", name: "Red Team", title: "Simulación de adversario",
    sub: "Simulación de adversario",
    lead: "Operaciones por objetivos con reglas de enfrentamiento acordadas y coordinación con tu equipo.",
    focus: [
      "Superficie externa, credenciales expuestas y vectores autorizados.",
      "Rutas hacia activos críticos documentadas paso a paso.",
      "Medimos qué vio tu SOC y cuándo.",
    ],
    color: "#FF1F4B", rgb: "255 31 75",
  },
  {
    id: "retest", code: "05", name: "Retest", title: "Validación de correcciones",
    sub: "Validación de correcciones",
    lead: "Reprobamos cada hallazgo corregido y entregamos una carta de cierre para auditoría.",
    focus: [
      "Mismo vector, misma evidencia, nuevo resultado.",
      "Revisamos que la corrección no abra otra ruta.",
      "Documento formal para clientes, auditores o reguladores.",
    ],
    color: "#2F7BFF", rgb: "47 123 255",
  },
];
