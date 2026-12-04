export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "¿Qué necesitan para empezar?",
    a: "Una autorización escrita, el alcance exacto (dominios, APIs, cuentas AWS), cuentas de prueba por cada rol y las ventanas horarias en que se puede probar.",
  },
  {
    q: "¿Las pruebas pueden afectar producción?",
    a: "No hacemos pruebas destructivas ni de denegación de servicio. Las acciones de mayor riesgo se coordinan previamente o se ejecutan en un entorno de staging.",
  },
  {
    q: "¿Acceden a datos reales de clientes?",
    a: "Validamos el impacto con el mínimo de datos necesario y detenemos la explotación al confirmar el acceso. Nada se extrae ni se conserva.",
  },
  {
    q: "¿Cuánto dura una evaluación?",
    a: "Depende del alcance. Lo definimos en el scoping, junto con el calendario de entrega del reporte y del retest.",
  },
  {
    q: "¿El reporte sirve para auditorías?",
    a: "Sí. Incluye resumen ejecutivo, metodología, evidencia por hallazgo y, tras el retest, una carta de cierre que puedes presentar a clientes, auditores o reguladores.",
  },
  {
    q: "¿Qué servicios ofrece UCIR?",
    a: "Pentesting de aplicaciones web y APIs, evaluación de seguridad en AWS, simulación de adversario (Red Team) y retest de correcciones con carta de cierre.",
  },
];
