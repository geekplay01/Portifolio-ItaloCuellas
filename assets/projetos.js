/* Lista única de sistemas e projetos. Sistema novo = uma entrada aqui + uma pasta em projetos/<slug>/.
   situacao: "uso" (em uso diário), "feito" (concluído) ou "obra" (em construção, sem link). */
window.PROJETOS = [
  { slug: "central-produto", situacao: "uso",
    nome: { pt: "Central de Produto", en: "Product Hub" },
    faz: { pt: "Engenharia de produto para peças mecânicas: catálogo, validação de desenho com IA, alterações de engenharia, vendas, estoque e garantia.",
           en: "Product engineering for mechanical parts: catalog, AI-assisted drawing validation, engineering changes, sales, inventory and warranty." } },
  { slug: "apresentacao-planejamento", situacao: "feito",
    nome: { pt: "Apresentação executiva em HTML", en: "Executive presentation in HTML" },
    faz: { pt: "Apresentação animada sobre planejamento e suprimentos de uma fábrica, feita para a área de Supply Chain.",
           en: "Animated presentation on factory planning and supply, made for the Supply Chain team." } },
  { slug: "", situacao: "obra",
    nome: { pt: "Próximo sistema", en: "Next system" },
    faz: { pt: "Em construção. Entra nesta lista quando estiver em uso.", en: "Being built. It joins this list once it's in use." } }
];
