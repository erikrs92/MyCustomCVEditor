// Generated from each design's config.json and demo.json. Run node scripts/build-design-data.cjs.
const DESIGN_DATA={
  "classic": {
    "name": "Clásica",
    "category": "Plantillas",
    "css": "designs/classic/style.css",
    "thumbnail": "designs/classic/thumbnail.svg",
    "config": {
      "id": "classic",
      "design": {
        "tpl": "classic",
        "accent": "#2563eb",
        "side": "#1e293b",
        "designId": "classic"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjU2M2ViIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "modern": {
    "name": "Moderna (barra lateral)",
    "category": "Plantillas",
    "css": "designs/modern/style.css",
    "thumbnail": "designs/modern/thumbnail.svg",
    "config": {
      "id": "modern",
      "design": {
        "tpl": "modern",
        "accent": "#2563eb",
        "side": "#1e293b",
        "designId": "modern"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjU2M2ViIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "minimal": {
    "name": "Minimalista",
    "category": "Plantillas",
    "css": "designs/minimal/style.css",
    "thumbnail": "designs/minimal/thumbnail.svg",
    "config": {
      "id": "minimal",
      "design": {
        "tpl": "minimal",
        "accent": "#2563eb",
        "side": "#1e293b",
        "designId": "minimal"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjU2M2ViIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "banner": {
    "name": "Banner con color (2 columnas)",
    "category": "Plantillas",
    "css": "designs/banner/style.css",
    "thumbnail": "designs/banner/thumbnail.svg",
    "config": {
      "id": "banner",
      "design": {
        "tpl": "banner",
        "accent": "#2563eb",
        "side": "#1e293b",
        "designId": "banner"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjU2M2ViIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "side": {
    "name": "Barra lateral oscura con foto",
    "category": "Plantillas",
    "css": "designs/side/style.css",
    "thumbnail": "designs/side/thumbnail.svg",
    "config": {
      "id": "side",
      "design": {
        "tpl": "side",
        "accent": "#2563eb",
        "side": "#1e293b",
        "designId": "side"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjU2M2ViIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "right": {
    "name": "Elegante (fechas a la derecha)",
    "category": "Plantillas",
    "css": "designs/right/style.css",
    "thumbnail": "designs/right/thumbnail.svg",
    "config": {
      "id": "right",
      "design": {
        "tpl": "right",
        "accent": "#2563eb",
        "side": "#1e293b",
        "designId": "right"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjU2M2ViIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "cinta": {
    "name": "Lateral claro + cinta de color",
    "category": "Plantillas",
    "css": "designs/cinta/style.css",
    "thumbnail": "designs/cinta/thumbnail.svg",
    "config": {
      "id": "cinta",
      "design": {
        "tpl": "cinta",
        "accent": "#7c3aed",
        "side": "#ede9fe",
        "designId": "cinta"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjN2MzYWVkIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "gris": {
    "name": "Lateral oscuro + foto con marco",
    "category": "Plantillas",
    "css": "designs/gris/style.css",
    "thumbnail": "designs/gris/thumbnail.svg",
    "config": {
      "id": "gris",
      "design": {
        "tpl": "gris",
        "accent": "#0d9488",
        "side": "#4b5563",
        "designId": "gris"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGQ5NDg4Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "color": {
    "name": "Cabecera oscura + lateral de color",
    "category": "Plantillas",
    "css": "designs/color/style.css",
    "thumbnail": "designs/color/thumbnail.svg",
    "config": {
      "id": "color",
      "design": {
        "tpl": "color",
        "accent": "#15803d",
        "side": "#15803d",
        "designId": "color"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTU4MDNkIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "foto": {
    "name": "Lateral con foto redonda",
    "category": "Plantillas",
    "css": "designs/foto/style.css",
    "thumbnail": "designs/foto/thumbnail.svg",
    "config": {
      "id": "foto",
      "design": {
        "tpl": "foto",
        "accent": "#6b21a8",
        "side": "#6b21a8",
        "designId": "foto"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjNmIyMWE4Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "franja": {
    "name": "Franja de color lateral",
    "category": "Plantillas",
    "css": "designs/franja/style.css",
    "thumbnail": "designs/franja/thumbnail.svg",
    "config": {
      "id": "franja",
      "design": {
        "tpl": "franja",
        "accent": "#d97706",
        "side": "#d97706",
        "designId": "franja"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZDk3NzA2Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "linea": {
    "name": "Una columna con línea de color",
    "category": "Plantillas",
    "css": "designs/linea/style.css",
    "thumbnail": "designs/linea/thumbnail.svg",
    "config": {
      "id": "linea",
      "design": {
        "tpl": "linea",
        "accent": "#15803d",
        "side": "#1e293b",
        "designId": "linea"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTU4MDNkIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "barra": {
    "name": "Barra superior + secciones con etiqueta",
    "category": "Plantillas",
    "css": "designs/barra/style.css",
    "thumbnail": "designs/barra/thumbnail.svg",
    "config": {
      "id": "barra",
      "design": {
        "tpl": "barra",
        "accent": "#b45309",
        "side": "#1e293b",
        "designId": "barra"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYjQ1MzA5Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "limpia": {
    "name": "Limpia en negro",
    "category": "Plantillas",
    "css": "designs/limpia/style.css",
    "thumbnail": "designs/limpia/thumbnail.svg",
    "config": {
      "id": "limpia",
      "design": {
        "tpl": "limpia",
        "accent": "#111827",
        "side": "#1e293b",
        "designId": "limpia"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExODI3Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "serif": {
    "name": "Serif centrada",
    "category": "Plantillas",
    "css": "designs/serif/style.css",
    "thumbnail": "designs/serif/thumbnail.svg",
    "config": {
      "id": "serif",
      "design": {
        "tpl": "serif",
        "accent": "#7f1d1d",
        "side": "#1e293b",
        "designId": "serif",
        "font": "Georgia,serif"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjN2YxZDFkIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "centro": {
    "name": "Cabecera centrada de color",
    "category": "Plantillas",
    "css": "designs/centro/style.css",
    "thumbnail": "designs/centro/thumbnail.svg",
    "config": {
      "id": "centro",
      "design": {
        "tpl": "centro",
        "accent": "#be185d",
        "side": "#1e293b",
        "designId": "centro"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYmUxODVkIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "etiq": {
    "name": "Secciones con etiqueta a la izquierda",
    "category": "Plantillas",
    "css": "designs/etiq/style.css",
    "thumbnail": "designs/etiq/thumbnail.svg",
    "config": {
      "id": "etiq",
      "design": {
        "tpl": "etiq",
        "accent": "#4f46e5",
        "side": "#1e293b",
        "designId": "etiq"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjNGY0NmU1Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "free": {
    "name": "Libre (zonas configurables)",
    "category": "Plantillas",
    "css": "designs/free/style.css",
    "thumbnail": "designs/free/thumbnail.svg",
    "config": {
      "id": "free",
      "design": {
        "tpl": "free",
        "accent": "#0f766e",
        "side": "#1f2937",
        "designId": "free"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGY3NjZlIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "ats": {
    "name": "ATS (una columna, texto plano)",
    "category": "Plantillas",
    "css": "designs/ats/style.css",
    "thumbnail": "designs/ats/thumbnail.svg",
    "config": {
      "id": "ats",
      "design": {
        "tpl": "ats",
        "accent": "#111827",
        "side": "#1e293b",
        "designId": "ats",
        "photo": false,
        "plain": true,
        "lvl": "text"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExODI3Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-0": {
    "name": "Cuadrícula con pestañas (azul)",
    "category": "Barra lateral clara",
    "css": "designs/presets/01-cuadricula-con-pestanas-azul/style.css",
    "thumbnail": "designs/presets/01-cuadricula-con-pestanas-azul/thumbnail.svg",
    "config": {
      "id": "preset-0",
      "design": {
        "tpl": "free",
        "accent": "#4f6df5",
        "tstyle": "fill",
        "dstyle": "right",
        "pshape": "square",
        "divider": true,
        "lvl": "bars",
        "sideW": 33,
        "designId": "preset-0"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjNGY2ZGY1Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-1": {
    "name": "Rosa con foto redonda arriba",
    "category": "Barra lateral clara",
    "css": "designs/presets/02-rosa-con-foto-redonda-arriba/style.css",
    "thumbnail": "designs/presets/02-rosa-con-foto-redonda-arriba/thumbnail.svg",
    "config": {
      "id": "preset-1",
      "design": {
        "tpl": "free",
        "accent": "#d03e3e",
        "tstyle": "plain",
        "dstyle": "right",
        "sidePos": "right",
        "ppos": "head",
        "cpos": "head",
        "sideW": 26,
        "lvl": "bars",
        "designId": "preset-1"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZDAzZTNlIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-2": {
    "name": "Verde oscuro, barra derecha",
    "category": "Barra lateral de color",
    "css": "designs/presets/03-verde-oscuro-barra-derecha/style.css",
    "thumbnail": "designs/presets/03-verde-oscuro-barra-derecha/thumbnail.svg",
    "config": {
      "id": "preset-2",
      "design": {
        "tpl": "free",
        "accent": "#1f4d44",
        "side": "#1f4d44",
        "tone": "dark",
        "sidePos": "right",
        "tstyle": "plain",
        "dstyle": "right",
        "sideW": 33,
        "lvl": "bars",
        "designId": "preset-2"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMWY0ZDQ0Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-3": {
    "name": "Línea de tiempo azul",
    "category": "Línea de tiempo",
    "css": "designs/presets/04-linea-de-tiempo-azul/style.css",
    "thumbnail": "designs/presets/04-linea-de-tiempo-azul/thumbnail.svg",
    "config": {
      "id": "preset-3",
      "design": {
        "tpl": "free",
        "accent": "#3b66f5",
        "tstyle": "plain",
        "dstyle": "line",
        "ppos": "head",
        "cpos": "head",
        "sideW": 28,
        "lvl": "bars",
        "designId": "preset-3"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjM2I2NmY1Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-4": {
    "name": "Beige con punto y línea",
    "category": "Barra lateral clara",
    "css": "designs/presets/05-beige-con-punto-y-linea/style.css",
    "thumbnail": "designs/presets/05-beige-con-punto-y-linea/thumbnail.svg",
    "config": {
      "id": "preset-4",
      "design": {
        "tpl": "free",
        "accent": "#8a7440",
        "tone": "light",
        "tstyle": "dot",
        "dstyle": "right",
        "sideW": 33,
        "lvl": "bars",
        "designId": "preset-4"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjOGE3NDQwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-5": {
    "name": "Naranja con barra derecha",
    "category": "Barra lateral clara",
    "css": "designs/presets/06-naranja-con-barra-derecha/style.css",
    "thumbnail": "designs/presets/06-naranja-con-barra-derecha/thumbnail.svg",
    "config": {
      "id": "preset-5",
      "design": {
        "tpl": "free",
        "accent": "#d9531e",
        "sidePos": "right",
        "tstyle": "dot",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "head",
        "sideW": 27,
        "lvl": "bars",
        "designId": "preset-5"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZDk1MzFlIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-6": {
    "name": "Crema elegante (nombre en color)",
    "category": "Clásicos serif",
    "css": "designs/presets/07-crema-elegante-nombre-en-color/style.css",
    "thumbnail": "designs/presets/07-crema-elegante-nombre-en-color/thumbnail.svg",
    "config": {
      "id": "preset-6",
      "design": {
        "tpl": "free",
        "accent": "#c4682f",
        "pbg": "#fdfcf7",
        "nameAcc": true,
        "pshape": "square",
        "ppos": "head",
        "tstyle": "plain",
        "dstyle": "tag",
        "font": "Georgia,serif",
        "sideW": 34,
        "lvl": "bars",
        "designId": "preset-6"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYzQ2ODJmIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-7": {
    "name": "Verde lima con etiquetas de fecha",
    "category": "Títulos con fondo o etiqueta",
    "css": "designs/presets/08-verde-lima-con-etiquetas-de-fecha/style.css",
    "thumbnail": "designs/presets/08-verde-lima-con-etiquetas-de-fecha/thumbnail.svg",
    "config": {
      "id": "preset-7",
      "design": {
        "tpl": "free",
        "accent": "#5a8f1e",
        "hdr": "soft",
        "pshape": "round",
        "tstyle": "thin",
        "dstyle": "tag",
        "font": "Georgia,serif",
        "ppos": "head",
        "cpos": "head",
        "sideW": 32,
        "lvl": "bars",
        "designId": "preset-7"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjNWE4ZjFlIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-8": {
    "name": "Clásica negra centrada",
    "category": "Clásicos serif",
    "css": "designs/presets/09-clasica-negra-centrada/style.css",
    "thumbnail": "designs/presets/09-clasica-negra-centrada/thumbnail.svg",
    "config": {
      "id": "preset-8",
      "design": {
        "tpl": "free",
        "accent": "#111111",
        "sidePos": "none",
        "hcenter": true,
        "tstyle": "line",
        "dstyle": "right",
        "font": "Georgia,serif",
        "lvl": "text",
        "designId": "preset-8"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExMTExIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-9": {
    "name": "Banda azul claro",
    "category": "Cabecera de color",
    "css": "designs/presets/10-banda-azul-claro/style.css",
    "thumbnail": "designs/presets/10-banda-azul-claro/thumbnail.svg",
    "config": {
      "id": "preset-9",
      "design": {
        "tpl": "free",
        "accent": "#0b7fb8",
        "hdr": "soft",
        "tstyle": "plain",
        "ppos": "head",
        "cpos": "head",
        "sideW": 28,
        "lvl": "list",
        "designId": "preset-9"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGI3ZmI4Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-10": {
    "name": "Minimal negro con divisor",
    "category": "Minimal / una columna",
    "css": "designs/presets/11-minimal-negro-con-divisor/style.css",
    "thumbnail": "designs/presets/11-minimal-negro-con-divisor/thumbnail.svg",
    "config": {
      "id": "preset-10",
      "design": {
        "tpl": "free",
        "accent": "#111111",
        "tstyle": "short",
        "divider": true,
        "ppos": "head",
        "cpos": "side",
        "sideW": 28,
        "lvl": "list",
        "designId": "preset-10"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExMTExIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-11": {
    "name": "Línea de tiempo celeste, sin barra",
    "category": "Línea de tiempo",
    "css": "designs/presets/12-linea-de-tiempo-celeste-sin-barra/style.css",
    "thumbnail": "designs/presets/12-linea-de-tiempo-celeste-sin-barra/thumbnail.svg",
    "config": {
      "id": "preset-11",
      "design": {
        "tpl": "free",
        "accent": "#1e78c8",
        "hdr": "soft",
        "sidePos": "none",
        "tstyle": "plain",
        "dstyle": "line",
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-11"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMWU3OGM4Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-12": {
    "name": "Celeste con puntos de nivel",
    "category": "Minimal / una columna",
    "css": "designs/presets/13-celeste-con-puntos-de-nivel/style.css",
    "thumbnail": "designs/presets/13-celeste-con-puntos-de-nivel/thumbnail.svg",
    "config": {
      "id": "preset-12",
      "design": {
        "tpl": "free",
        "accent": "#0f86b8",
        "sidePos": "none",
        "tstyle": "thin",
        "dstyle": "left",
        "ppos": "head",
        "cpos": "head",
        "nameAcc": true,
        "lvl": "dots",
        "designId": "preset-12"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGY4NmI4Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-13": {
    "name": "Serif doble línea centrada",
    "category": "Clásicos serif",
    "css": "designs/presets/14-serif-doble-linea-centrada/style.css",
    "thumbnail": "designs/presets/14-serif-doble-linea-centrada/thumbnail.svg",
    "config": {
      "id": "preset-13",
      "design": {
        "tpl": "free",
        "accent": "#111111",
        "sidePos": "none",
        "hcenter": true,
        "tstyle": "line",
        "dstyle": "right",
        "font": "Georgia,serif",
        "lvl": "bars",
        "designId": "preset-13"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExMTExIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-14": {
    "name": "Barra menta con perfil",
    "category": "Barra lateral de color",
    "css": "designs/presets/15-barra-menta-con-perfil/style.css",
    "thumbnail": "designs/presets/15-barra-menta-con-perfil/thumbnail.svg",
    "config": {
      "id": "preset-14",
      "design": {
        "tpl": "free",
        "accent": "#14866a",
        "side": "#14866a",
        "tone": "dark",
        "tstyle": "thin",
        "dstyle": "left",
        "sideW": 33,
        "lvl": "bars",
        "designId": "preset-14"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTQ4NjZhIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-15": {
    "name": "Barra azul intenso",
    "category": "Barra lateral de color",
    "css": "designs/presets/16-barra-azul-intenso/style.css",
    "thumbnail": "designs/presets/16-barra-azul-intenso/thumbnail.svg",
    "config": {
      "id": "preset-15",
      "design": {
        "tpl": "free",
        "accent": "#0b5cc0",
        "side": "#0b5cc0",
        "tone": "dark",
        "tstyle": "plain",
        "dstyle": "right",
        "sideW": 32,
        "lvl": "bars",
        "designId": "preset-15"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGI1Y2MwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-16": {
    "name": "Rojo con títulos rellenos",
    "category": "Títulos con fondo o etiqueta",
    "css": "designs/presets/17-rojo-con-titulos-rellenos/style.css",
    "thumbnail": "designs/presets/17-rojo-con-titulos-rellenos/thumbnail.svg",
    "config": {
      "id": "preset-16",
      "design": {
        "tpl": "free",
        "accent": "#b80000",
        "tone": "light",
        "tstyle": "fill",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "head",
        "sideW": 28,
        "lvl": "bars",
        "designId": "preset-16"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYjgwMDAwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-17": {
    "name": "Lila con títulos en banda",
    "category": "Títulos con fondo o etiqueta",
    "css": "designs/presets/18-lila-con-titulos-en-banda/style.css",
    "thumbnail": "designs/presets/18-lila-con-titulos-en-banda/thumbnail.svg",
    "config": {
      "id": "preset-17",
      "design": {
        "tpl": "free",
        "accent": "#7e6aa6",
        "hdr": "band",
        "tone": "light",
        "pbg": "#f5f5f5",
        "tstyle": "band",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "head",
        "sideW": 30,
        "lvl": "bars",
        "designId": "preset-17"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjN2U2YWE2Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-18": {
    "name": "Dorado con barra lateral",
    "category": "Barra lateral de color",
    "css": "designs/presets/19-dorado-con-barra-lateral/style.css",
    "thumbnail": "designs/presets/19-dorado-con-barra-lateral/thumbnail.svg",
    "config": {
      "id": "preset-18",
      "design": {
        "tpl": "free",
        "accent": "#8f7a3a",
        "side": "#8f7a3a",
        "tone": "dark",
        "tstyle": "thin",
        "dstyle": "auto",
        "sideW": 33,
        "lvl": "bars",
        "designId": "preset-18"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjOGY3YTNhIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-19": {
    "name": "Verde azulado con foto",
    "category": "Barra lateral de color",
    "css": "designs/presets/20-verde-azulado-con-foto/style.css",
    "thumbnail": "designs/presets/20-verde-azulado-con-foto/thumbnail.svg",
    "config": {
      "id": "preset-19",
      "design": {
        "tpl": "free",
        "accent": "#0e7480",
        "side": "#0e7480",
        "tone": "dark",
        "tstyle": "thin",
        "dstyle": "right",
        "sideW": 32,
        "pshape": "square",
        "lvl": "bars",
        "designId": "preset-19"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGU3NDgwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-20": {
    "name": "Clásico azul, títulos con línea",
    "category": "Clásicos serif",
    "css": "designs/presets/21-clasico-azul-titulos-con-linea/style.css",
    "thumbnail": "designs/presets/21-clasico-azul-titulos-con-linea/thumbnail.svg",
    "config": {
      "id": "preset-20",
      "design": {
        "tpl": "free",
        "accent": "#0a4d9a",
        "sidePos": "none",
        "hcenter": true,
        "tstyle": "thin",
        "dstyle": "left",
        "font": "Georgia,serif",
        "lvl": "bars",
        "designId": "preset-20"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGE0ZDlhIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-21": {
    "name": "Naranja, nombre en color",
    "category": "Barra lateral clara",
    "css": "designs/presets/22-naranja-nombre-en-color/style.css",
    "thumbnail": "designs/presets/22-naranja-nombre-en-color/thumbnail.svg",
    "config": {
      "id": "preset-21",
      "design": {
        "tpl": "free",
        "accent": "#f26a1b",
        "sidePos": "right",
        "nameAcc": true,
        "tstyle": "thin",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "head",
        "sideW": 28,
        "lvl": "bars",
        "designId": "preset-21"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZjI2YTFiIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-22": {
    "name": "Cabecera oscura minimal",
    "category": "Cabecera de color",
    "css": "designs/presets/23-cabecera-oscura-minimal/style.css",
    "thumbnail": "designs/presets/23-cabecera-oscura-minimal/thumbnail.svg",
    "config": {
      "id": "preset-22",
      "design": {
        "tpl": "free",
        "accent": "#111111",
        "hdr": "dark",
        "sidePos": "none",
        "tstyle": "thin",
        "dstyle": "left",
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-22"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExMTExIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-23": {
    "name": "Azul petróleo, nombre grande",
    "category": "Minimal / una columna",
    "css": "designs/presets/24-azul-petroleo-nombre-grande/style.css",
    "thumbnail": "designs/presets/24-azul-petroleo-nombre-grande/thumbnail.svg",
    "config": {
      "id": "preset-23",
      "design": {
        "tpl": "free",
        "accent": "#3d7f8f",
        "sidePos": "none",
        "nameAcc": true,
        "tstyle": "line",
        "dstyle": "left",
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-23"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjM2Q3ZjhmIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-24": {
    "name": "Azul con barra vertical en títulos",
    "category": "Títulos con fondo o etiqueta",
    "css": "designs/presets/25-azul-con-barra-vertical-en-titulos/style.css",
    "thumbnail": "designs/presets/25-azul-con-barra-vertical-en-titulos/thumbnail.svg",
    "config": {
      "id": "preset-24",
      "design": {
        "tpl": "free",
        "accent": "#1d5fa8",
        "sidePos": "none",
        "tstyle": "bar",
        "dstyle": "right",
        "lvl": "bars",
        "designId": "preset-24"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMWQ1ZmE4Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-25": {
    "name": "Banda amarilla serif",
    "category": "Cabecera de color",
    "css": "designs/presets/26-banda-amarilla-serif/style.css",
    "thumbnail": "designs/presets/26-banda-amarilla-serif/thumbnail.svg",
    "config": {
      "id": "preset-25",
      "design": {
        "tpl": "free",
        "accent": "#a07800",
        "hdr": "soft",
        "sidePos": "left",
        "tone": "none",
        "tstyle": "plain",
        "dstyle": "right",
        "font": "Georgia,serif",
        "sideW": 40,
        "lvl": "bars",
        "designId": "preset-25"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYTA3ODAwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-26": {
    "name": "Crema serif con fecha en línea",
    "category": "Clásicos serif",
    "css": "designs/presets/27-crema-serif-con-fecha-en-linea/style.css",
    "thumbnail": "designs/presets/27-crema-serif-con-fecha-en-linea/thumbnail.svg",
    "config": {
      "id": "preset-26",
      "design": {
        "tpl": "free",
        "accent": "#0a4d9a",
        "pbg": "#fdf6e3",
        "font": "Georgia,serif",
        "sidePos": "right",
        "tstyle": "thin",
        "dstyle": "line",
        "ppos": "head",
        "cpos": "head",
        "sideW": 34,
        "lvl": "bars",
        "designId": "preset-26"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMGE0ZDlhIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-27": {
    "name": "Salmón centrado, barra derecha",
    "category": "Barra lateral clara",
    "css": "designs/presets/28-salmon-centrado-barra-derecha/style.css",
    "thumbnail": "designs/presets/28-salmon-centrado-barra-derecha/thumbnail.svg",
    "config": {
      "id": "preset-27",
      "design": {
        "tpl": "free",
        "accent": "#c8602a",
        "hcenter": true,
        "sidePos": "right",
        "tstyle": "plain",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "side",
        "sideW": 28,
        "lvl": "bars",
        "font": "Georgia,serif",
        "designId": "preset-27"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYzg2MDJhIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "text"
          }
        ]
      }
    }
  },
  "preset-28": {
    "name": "Verde con fechas en etiqueta",
    "category": "Títulos con fondo o etiqueta",
    "css": "designs/presets/29-verde-con-fechas-en-etiqueta/style.css",
    "thumbnail": "designs/presets/29-verde-con-fechas-en-etiqueta/thumbnail.svg",
    "config": {
      "id": "preset-28",
      "design": {
        "tpl": "free",
        "accent": "#3f9a12",
        "sidePos": "none",
        "tstyle": "plain",
        "dstyle": "tag",
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-28"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjM2Y5YTEyIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-29": {
    "name": "Barra clara, negro y barras",
    "category": "Barra lateral clara",
    "css": "designs/presets/30-barra-clara-negro-y-barras/style.css",
    "thumbnail": "designs/presets/30-barra-clara-negro-y-barras/thumbnail.svg",
    "config": {
      "id": "preset-29",
      "design": {
        "tpl": "free",
        "accent": "#222222",
        "tone": "light",
        "tstyle": "short",
        "dstyle": "left",
        "sideW": 30,
        "lvl": "bars",
        "designId": "preset-29"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMjIyMjIyIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-30": {
    "name": "Barra oscura con acento amarillo",
    "category": "Barra lateral de color",
    "css": "designs/presets/31-barra-oscura-con-acento-amarillo/style.css",
    "thumbnail": "designs/presets/31-barra-oscura-con-acento-amarillo/thumbnail.svg",
    "config": {
      "id": "preset-30",
      "design": {
        "tpl": "free",
        "accent": "#a67c00",
        "side": "#1c2b36",
        "tone": "dark",
        "tstyle": "plain",
        "dstyle": "line",
        "sideW": 32,
        "pshape": "circle",
        "lvl": "list",
        "designId": "preset-30"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYTY3YzAwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-31": {
    "name": "Cabecera oscura, títulos rellenos",
    "category": "Cabecera de color",
    "css": "designs/presets/32-cabecera-oscura-titulos-rellenos/style.css",
    "thumbnail": "designs/presets/32-cabecera-oscura-titulos-rellenos/thumbnail.svg",
    "config": {
      "id": "preset-31",
      "design": {
        "tpl": "free",
        "accent": "#2b7de9",
        "hdr": "dark",
        "sidePos": "none",
        "tstyle": "fill",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "head",
        "font": "Georgia,serif",
        "lvl": "bars",
        "designId": "preset-31"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMmI3ZGU5Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-32": {
    "name": "Barra naranja grande",
    "category": "Barra lateral de color",
    "css": "designs/presets/33-barra-naranja-grande/style.css",
    "thumbnail": "designs/presets/33-barra-naranja-grande/thumbnail.svg",
    "config": {
      "id": "preset-32",
      "design": {
        "tpl": "free",
        "accent": "#d96a00",
        "side": "#d96a00",
        "tone": "dark",
        "tstyle": "plain",
        "dstyle": "left",
        "sideW": 30,
        "pshape": "square",
        "font": "Georgia,serif",
        "lvl": "list",
        "designId": "preset-32"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZDk2YTAwIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-33": {
    "name": "Cabecera oscura, títulos azules",
    "category": "Cabecera de color",
    "css": "designs/presets/34-cabecera-oscura-titulos-azules/style.css",
    "thumbnail": "designs/presets/34-cabecera-oscura-titulos-azules/thumbnail.svg",
    "config": {
      "id": "preset-33",
      "design": {
        "tpl": "free",
        "accent": "#1e88e5",
        "hdr": "dark",
        "sidePos": "none",
        "tstyle": "plain",
        "dstyle": "left",
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-33"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMWU4OGU1Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-34": {
    "name": "Cabecera gris oscuro con línea de tiempo",
    "category": "Línea de tiempo",
    "css": "designs/presets/35-cabecera-gris-oscuro-con-linea-de-tiempo/style.css",
    "thumbnail": "designs/presets/35-cabecera-gris-oscuro-con-linea-de-tiempo/thumbnail.svg",
    "config": {
      "id": "preset-34",
      "design": {
        "tpl": "free",
        "accent": "#3a3d42",
        "hdr": "dark",
        "sidePos": "none",
        "tstyle": "thin",
        "dstyle": "line",
        "ppos": "head",
        "cpos": "head",
        "lvl": "text",
        "designId": "preset-34"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjM2EzZDQyIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-35": {
    "name": "Coral con barra derecha clara",
    "category": "Barra lateral clara",
    "css": "designs/presets/36-coral-con-barra-derecha-clara/style.css",
    "thumbnail": "designs/presets/36-coral-con-barra-derecha-clara/thumbnail.svg",
    "config": {
      "id": "preset-35",
      "design": {
        "tpl": "free",
        "accent": "#d9474c",
        "hdr": "soft",
        "sidePos": "right",
        "tone": "light",
        "tstyle": "fill",
        "dstyle": "left",
        "ppos": "side",
        "cpos": "side",
        "sideW": 30,
        "pshape": "square",
        "lvl": "bars",
        "designId": "preset-35"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZDk0NzRjIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-36": {
    "name": "Barra gris violeta con foto",
    "category": "Barra lateral de color",
    "css": "designs/presets/37-barra-gris-violeta-con-foto/style.css",
    "thumbnail": "designs/presets/37-barra-gris-violeta-con-foto/thumbnail.svg",
    "config": {
      "id": "preset-36",
      "design": {
        "tpl": "free",
        "accent": "#f0605d",
        "side": "#5f5b73",
        "tone": "dark",
        "tstyle": "thin",
        "dstyle": "right",
        "sideW": 32,
        "pshape": "square",
        "lvl": "bars",
        "designId": "preset-36"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZjA2MDVkIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-37": {
    "name": "Línea de tiempo con títulos grandes",
    "category": "Línea de tiempo",
    "css": "designs/presets/38-linea-de-tiempo-con-titulos-grandes/style.css",
    "thumbnail": "designs/presets/38-linea-de-tiempo-con-titulos-grandes/thumbnail.svg",
    "config": {
      "id": "preset-37",
      "design": {
        "tpl": "free",
        "accent": "#2a7fc4",
        "sidePos": "none",
        "tstyle": "plain",
        "dstyle": "line",
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-37"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMmE3ZmM0Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-38": {
    "name": "Cabecera oscura, títulos con etiqueta",
    "category": "Cabecera de color",
    "css": "designs/presets/39-cabecera-oscura-titulos-con-etiqueta/style.css",
    "thumbnail": "designs/presets/39-cabecera-oscura-titulos-con-etiqueta/thumbnail.svg",
    "config": {
      "id": "preset-38",
      "design": {
        "tpl": "free",
        "accent": "#1f9d45",
        "hdr": "dark",
        "tone": "none",
        "tstyle": "fill",
        "dstyle": "right",
        "font": "Georgia,serif",
        "ppos": "head",
        "cpos": "head",
        "sideW": 30,
        "lvl": "dots",
        "side": "#0f2a1c",
        "designId": "preset-38"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMWY5ZDQ1Ii8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-39": {
    "name": "Violeta con cabecera suave centrada",
    "category": "Clásicos serif",
    "css": "designs/presets/40-violeta-con-cabecera-suave-centrada/style.css",
    "thumbnail": "designs/presets/40-violeta-con-cabecera-suave-centrada/thumbnail.svg",
    "config": {
      "id": "preset-39",
      "design": {
        "tpl": "free",
        "accent": "#8e24aa",
        "hdr": "soft",
        "hcenter": true,
        "tstyle": "plain",
        "dstyle": "right",
        "font": "Georgia,serif",
        "sideW": 32,
        "ppos": "head",
        "cpos": "head",
        "lvl": "bars",
        "designId": "preset-39"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjOGUyNGFhIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-40": {
    "name": "Cabecera oscura, títulos dorados",
    "category": "Cabecera de color",
    "css": "designs/presets/41-cabecera-oscura-titulos-dorados/style.css",
    "thumbnail": "designs/presets/41-cabecera-oscura-titulos-dorados/thumbnail.svg",
    "config": {
      "id": "preset-40",
      "design": {
        "tpl": "free",
        "accent": "#b8863b",
        "hdr": "dark",
        "sidePos": "none",
        "tstyle": "plain",
        "dstyle": "left",
        "ppos": "head",
        "cpos": "head",
        "lvl": "text",
        "designId": "preset-40"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Responsable de proyectos",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjYjg4NjNiIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Responsable de proyectos",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Analista de proyectos",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Gestión de proyectos",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Metodologías ágiles",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Planificación:90, Scrum:85, Liderazgo:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-41": {
    "name": "Serif con líneas finas",
    "category": "Clásicos serif",
    "css": "designs/presets/42-serif-con-lineas-finas/style.css",
    "thumbnail": "designs/presets/42-serif-con-lineas-finas/thumbnail.svg",
    "config": {
      "id": "preset-41",
      "design": {
        "tpl": "free",
        "accent": "#333333",
        "sidePos": "none",
        "tstyle": "thin",
        "dstyle": "right",
        "font": "Georgia,serif",
        "lvl": "bars",
        "designId": "preset-41"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Diseñadora de producto",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMzMzMzMzIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseñadora de producto",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Diseñadora UX",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño y comunicación",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Diseño accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "Figma:90, Diseño UX:85, Prototipos:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "main",
            "width": "half",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-42": {
    "name": "Naranja centrado, dos columnas",
    "category": "Minimal / una columna",
    "css": "designs/presets/43-naranja-centrado-dos-columnas/style.css",
    "thumbnail": "designs/presets/43-naranja-centrado-dos-columnas/thumbnail.svg",
    "config": {
      "id": "preset-42",
      "design": {
        "tpl": "free",
        "accent": "#f26a1b",
        "hcenter": true,
        "sidePos": "right",
        "tone": "none",
        "tstyle": "thin",
        "dstyle": "right",
        "ppos": "head",
        "cpos": "head",
        "sideW": 30,
        "lvl": "bars",
        "designId": "preset-42"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjZjI2YTFiIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  },
  "preset-43": {
    "name": "Barra centrada negra",
    "category": "Barra lateral clara",
    "css": "designs/presets/44-barra-centrada-negra/style.css",
    "thumbnail": "designs/presets/44-barra-centrada-negra/thumbnail.svg",
    "config": {
      "id": "preset-43",
      "design": {
        "tpl": "free",
        "accent": "#111111",
        "hcenter": true,
        "tone": "none",
        "tstyle": "plain",
        "dstyle": "right",
        "sideW": 30,
        "lvl": "bars",
        "designId": "preset-43"
      },
      "sections": [
        {
          "key": "profile",
          "title": "Perfil",
          "type": "text",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "experience",
          "title": "Experiencia",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "education",
          "title": "Educación",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "certifications",
          "title": "Certificaciones",
          "type": "entries",
          "layout": {
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "skills",
          "title": "Habilidades",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        },
        {
          "key": "languages",
          "title": "Idiomas",
          "type": "tags",
          "layout": {
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        }
      ]
    },
    "demo": {
      "data": {
        "name": "Alex Rivera",
        "title": "Ingeniera de software",
        "email": "alex@example.com",
        "phone": "+00 123 456 789",
        "city": "Ciudad de ejemplo",
        "web": "example.com/portfolio",
        "photoData": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMmU4ZjAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjYxIiByPSIyOSIgZmlsbD0iI2NiZDVlMSIvPjxwYXRoIGQ9Ik0yMyAxNjB2LTIwYTU3IDU3IDAgMCAxIDExNCAwdjIwIiBmaWxsPSIjMTExMTExIi8+PHBhdGggZD0iTTUwIDUzYTMwIDMwIDAgMCAxIDYwIDB2OUg1MCIgZmlsbD0iIzMzNDE1NSIvPjwvc3ZnPg==",
        "sections": [
          {
            "id": "demo-profile",
            "title": "Perfil",
            "type": "text",
            "text": "Datos ficticios de demostración. Profesional con experiencia en soluciones digitales y colaboración con equipos multidisciplinarios.",
            "items": [],
            "sectionKey": "profile",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-experience",
            "title": "Experiencia",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniera de software",
                "org": "Estudio Horizonte (ficticio)",
                "dates": "2022 - Actualidad",
                "desc": "Coordinación de proyectos digitales y mejora de procesos.\nEntrega de soluciones accesibles junto a un equipo de cinco personas."
              },
              {
                "role": "Desarrolladora web",
                "org": "Laboratorio Norte (ficticio)",
                "dates": "2019 - 2022",
                "desc": "Participación en proyectos web, documentación y trabajo con clientes."
              }
            ],
            "sectionKey": "experience",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-education",
            "title": "Educación",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Ingeniería informática",
                "org": "Universidad de ejemplo (ficticia)",
                "dates": "2015 - 2019",
                "desc": ""
              }
            ],
            "sectionKey": "education",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-certifications",
            "title": "Certificaciones",
            "type": "entries",
            "text": "",
            "items": [
              {
                "role": "Desarrollo web accesible",
                "org": "Academia de ejemplo (ficticia)",
                "dates": "2024",
                "desc": "Certificación ilustrativa, sin validez real."
              }
            ],
            "sectionKey": "certifications",
            "zone": "main",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-skills",
            "title": "Habilidades",
            "type": "tags",
            "text": "JavaScript:90, CSS:85, SQL:80",
            "items": [],
            "sectionKey": "skills",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          },
          {
            "id": "demo-languages",
            "title": "Idiomas",
            "type": "tags",
            "text": "Español:100, Inglés:80",
            "items": [],
            "sectionKey": "languages",
            "zone": "side",
            "width": "full",
            "cols": "1",
            "tstyle": "auto",
            "lvl": "auto"
          }
        ]
      }
    }
  }
};
