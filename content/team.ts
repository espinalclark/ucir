export type Cert = { name: string; issuer: string; url?: string };

export type Member = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  certs: Cert[];
  skills: string[];
  color: string;
  rgb: string;
  linkedin?: string;
};

export const team: Member[] = [
  {
    id: "clark",
    name: "Clark Espinal",
    role: "Gerente General · Pentester",
    bio: "Pentester especializado en Active Directory, aplicaciones web, APIs y AWS. Une la mirada ofensiva con la arquitectura y la seguridad en la nube, y suma el análisis estático de código (SAST) para cerrar las brechas desde su origen.",
    photo: "/team/cl4rksec.webp",
        certs: [
      {
        name: "eJPT",
        issuer: "INE Security",
        url: "https://certs.ine.com/deaa189f-1b5b-4cfd-9b07-3edaa39334d0",
      },
      {
        name: "ICCA",
        issuer: "INE Security",
        url: "https://certs.ine.com/3887f35f-2411-4eda-84f3-3bf4553786b1",
      },
      {
        name: "Ethical Hacker",
        issuer: "Cisco Networking Academy",
        url: "https://certs.ine.com/97f82cd1-bb44-4547-8326-b389abbdd680?username=clarkespinal950498",
      },
    ],
    skills: ["Active Directory", "Web", "API", "AWS", "Cloud Architecture", "SAST"],
    color: "#00F0C8",
    rgb: "0 240 200",
  },
  {
    id: "socio-2",
    name: "[Nombre Apellido]",
    role: "[Cargo]",
    bio: "[Breve descripción: experiencia, especialidad y qué aporta a cada engagement.]",
    certs: [{ name: "[Certificación]", issuer: "[Emisor]" }],
    skills: ["[Especialidad]"],
    color: "#FF1F4B",
    rgb: "255 31 75",
  },
  {
    id: "socio-3",
    name: "[Nombre Apellido]",
    role: "[Cargo]",
    bio: "[Breve descripción: experiencia, especialidad y qué aporta a cada engagement.]",
    certs: [{ name: "[Certificación]", issuer: "[Emisor]" }],
    skills: ["[Especialidad]"],
    color: "#2F7BFF",
    rgb: "47 123 255",
  },
  {
    id: "socio-4",
    name: "[Nombre Apellido]",
    role: "[Cargo]",
    bio: "[Breve descripción: experiencia, especialidad y qué aporta a cada engagement.]",
    certs: [{ name: "[Certificación]", issuer: "[Emisor]" }],
    skills: ["[Especialidad]"],
    color: "#FF5A00",
    rgb: "255 90 0",
  },
];
