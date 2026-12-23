/* Deputados e senadores da cidade: quem mora ou tem domicílio eleitoral aqui (com fonte), quem muda de casa e quem assume em 2027.
   Quem nasceu na cidade entra sozinho, pelos dados oficiais. Chave: casa-id do Observatório de Minas. */
const PARLAMENTARES = {
 mora: {
  "estaduais-26148": ["Votou em BH em 2024, quando foi candidato a prefeito", "Band Minas", "https://www.band.com.br/minas-gerais/noticias/candidatos-a-prefeitura-de-belo-horizonte-votam-em-escolas-da-capital-202410061734"],
  "estaduais-26111": ["Votou em BH em 2024, quando foi candidato a prefeito", "Band Minas", "https://www.band.com.br/minas-gerais/noticias/candidatos-a-prefeitura-de-belo-horizonte-votam-em-escolas-da-capital-202410061734"],
  "senadores-5990": ["Votou em BH em 2024, quando foi candidato a prefeito", "Band Minas", "https://www.band.com.br/minas-gerais/noticias/candidatos-a-prefeitura-de-belo-horizonte-votam-em-escolas-da-capital-202410061734"],
  "estaduais-28873": ["Era vereadora de BH quando se elegeu deputada", "Câmara Municipal de BH", "https://cmbh.mg.gov.br/print/comunica%C3%A7%C3%A3o/not%C3%ADcias/2022/10/tr%C3%AAs-vereadores-foram-eleitos-para-c%C3%A2mara-dos-deputados-e-tr%C3%AAs-para-0"],
  "federais-220622": ["Era vereadora de BH quando se elegeu deputada", "Câmara Municipal de BH", "https://cmbh.mg.gov.br/print/comunica%C3%A7%C3%A3o/not%C3%ADcias/2022/10/tr%C3%AAs-vereadores-foram-eleitos-para-c%C3%A2mara-dos-deputados-e-tr%C3%AAs-para-0"],
  "federais-74160": ["Vota em BH, cidade de que foi prefeito", "CNN Brasil", "https://www.cnnbrasil.com.br/eleicoes/eleicoes-2026-patrus-ananias-vota-em-belo-horizonte/"]
 },
 vai: {"federais-160758": "Eleito senador, assume em fevereiro de 2027", "estaduais-28869": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28860": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28862": "Eleito deputado federal, assume em fevereiro de 2027", "senadores-6337": "Governador eleito, deixa o Senado em janeiro de 2027"},
 novos: [
  {"nome": "Pedro Rousseff", "cargo": "Deputado federal", "partido": "PT", "votos": 118567, "liga": "Vereador de Belo Horizonte", "fonte": "Hoje em Dia", "url": "https://www.hojeemdia.com.br/politica/so-4-vereadores-de-bh-s-o-eleitos-deputados-derrotados-outros-22-candidatos-seguem-na-camara-1.1135666", "quando": "1º de fevereiro de 2027"},
  {"nome": "Pablo Almeida", "cargo": "Deputado estadual", "partido": "PL", "votos": 227009, "liga": "Vereador de Belo Horizonte", "fonte": "Hoje em Dia", "url": "https://www.hojeemdia.com.br/politica/so-4-vereadores-de-bh-s-o-eleitos-deputados-derrotados-outros-22-candidatos-seguem-na-camara-1.1135666", "quando": "1º de fevereiro de 2027"},
  {"nome": "Iza Lourença", "cargo": "Deputada estadual", "partido": "PSOL", "votos": 104524, "liga": "Vereadora de Belo Horizonte", "fonte": "Hoje em Dia", "url": "https://www.hojeemdia.com.br/politica/so-4-vereadores-de-bh-s-o-eleitos-deputados-derrotados-outros-22-candidatos-seguem-na-camara-1.1135666", "quando": "1º de fevereiro de 2027"},
  {"nome": "Flávia Borja", "cargo": "Deputada estadual", "partido": "Podemos", "votos": 39657, "liga": "Vereadora de Belo Horizonte", "fonte": "Hoje em Dia", "url": "https://www.hojeemdia.com.br/politica/so-4-vereadores-de-bh-s-o-eleitos-deputados-derrotados-outros-22-candidatos-seguem-na-camara-1.1135666", "quando": "1º de fevereiro de 2027"}
 ]
};
