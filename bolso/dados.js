/* No seu bolso, Belo Horizonte. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, água, combustível e comida na capital, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 6,25", "detalhe": "Tarifa das linhas convencionais, sem aumento na virada do ano. As alimentadoras caem de R$ 6 para R$ 3.", "fonte": "Prefeitura de BH", "url": "https://prefeitura.pbh.gov.br/noticias/prefeitura-anuncia-reducao-e-congelamento-da-tarifa-do-transporte-coletivo-em-bh-partir-de", "periodo": "Alimentadoras a partir de 2/1/2027"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "6%", "detalhe": "Para quem antecipar ao menos duas parcelas até 29 de janeiro. O imposto sobe 5,08% e pode ser pago em até 11 vezes, a partir de 15 de fevereiro.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/cidades/2026/12/30/pbh-define-desconto-menor-para-pagamento-a-vista-do-iptu-2027", "periodo": "IPTU 2027"},
  {"rotulo": "Taxa de coleta de lixo", "valor": "R$ 476,43", "detalhe": "Por ano, onde o caminhão passa em dias alternados. Com coleta diária, são R$ 952,86.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/cidades/2026/12/30/pbh-define-desconto-menor-para-pagamento-a-vista-do-iptu-2027", "periodo": "2027, na guia do IPTU"},
  {"rotulo": "Reajuste da conta de água", "valor": "7,74%", "detalhe": "Aumento médio de água e esgoto da Copasa a partir de 22 de janeiro. A inflação do período foi de 4,04%.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf", "periodo": "A partir de 22/1/2027"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,49", "detalhe": "Preço médio em 41 postos, de R$ 6,15 a R$ 6,99. O etanol sai em média por R$ 4,49.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/belo-horizonte", "periodo": "14 e 15/12/2026"},
  {"rotulo": "Cesta básica", "valor": "R$ 865,72", "detalhe": "Subiu 10,43% em um mês e 18,50% em um ano. Leva 53,41% do salário mínimo.", "fonte": "Ipead, via Diário do Comércio", "url": "https://diariodocomercio.com.br/economia/cesta-basica-bh-novembro-2026-alta-tomate/", "periodo": "Novembro de 2026"}
 ],
 "agenda": [
  {"data": "2027-01-02", "rotulo": "2 jan 2027", "evento": "Passagem das linhas alimentadoras cai de R$ 6 para R$ 3.", "fonte": "Prefeitura de BH", "url": "https://prefeitura.pbh.gov.br/noticias/prefeitura-anuncia-reducao-e-congelamento-da-tarifa-do-transporte-coletivo-em-bh-partir-de"},
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-09", "rotulo": "9 jan 2027", "evento": "Ônibus metropolitanos sobem 7,88%, com tarifas de R$ 6,60 a R$ 67,35. O municipal não muda.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/cidades/2026/12/29/passagens-de-onibus-da-grande-bh-sobem-7-88-em-9-de-janeiro-veja-novos-precos"},
  {"data": "2027-01-22", "rotulo": "22 jan 2027", "evento": "Conta de água e esgoto da Copasa sobe 7,74%, em média.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf"},
  {"data": "2027-01-29", "rotulo": "29 jan 2027", "evento": "Último dia para pagar o IPTU com 6% de desconto.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/cidades/2026/12/30/pbh-define-desconto-menor-para-pagamento-a-vista-do-iptu-2027"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Vence a primeira parcela do IPTU 2027.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/cidades/2026/12/30/pbh-define-desconto-menor-para-pagamento-a-vista-do-iptu-2027"}
 ],
 "noticias": [
  {"tag": "Tarifas", "titulo": "Conta da Copasa sobe 7,74% em janeiro", "resumo": "O reajuste médio de água e esgoto foi aprovado pela agência reguladora do estado e vale a partir do dia 22.", "angulo": "O aumento é quase o dobro da inflação de 4,04% usada no cálculo. Incentivos e compensações explicam a diferença.", "fonte": "Diário do Comércio", "url": "https://diariodocomercio.com.br/economia/reajuste-tarifario-copasa-2027/", "data": "2026-12-22"},
  {"tag": "Preços", "titulo": "Tomate dispara e cesta básica de BH chega a R$ 865,72", "resumo": "A alta foi de 10,43% em novembro e de 18,50% em um ano, segundo o Ipead.", "angulo": "Quem ganha um salário mínimo gasta mais da metade dele só com a cesta.", "fonte": "Diário do Comércio", "url": "https://diariodocomercio.com.br/economia/cesta-basica-bh-novembro-2026-alta-tomate/", "data": "2026-12-04"}
 ]
};
