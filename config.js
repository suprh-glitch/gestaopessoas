/* Configuração dos descritivos de cargo.
   Padrão: o PDF fica em descritivos/ com o nome do cargo em minúsculas, sem acento, com hífens
   (ex.: "Secretária Executiva" -> descritivos/secretaria-executiva.pdf) e é encontrado sozinho.
   Para um nome de arquivo diferente, informe aqui:  'Nome do Cargo': 'descritivos/arquivo.pdf'  */
var DESCRITIVOS = {};

/* Descritivos já elaborados (aparecem com a miniatura de prancheta no organograma).
   Ao subir um novo PDF em descritivos/, acrescente aqui o nome do arquivo sem ".pdf"
   (nome do cargo em minúsculas, sem acento, com hífens). Funciona também abrindo o arquivo direto no computador. */
var DESCRITIVOS_LISTA = ['acougueiro'];

/* Objetivo da função (aparece no pop-up do organograma e na árvore de descrições).
   Chave = nome do arquivo sem ".pdf" (nome do cargo em minúsculas, sem acento, com hífens). */
var DESCRITIVOS_OBJETIVO = {
  'acougueiro': "Cargo técnico e operacional responsável por executar as atividades do setor de açougue, incluindo desossa, cortes, preparo, abastecimento, atendimento, organização e limpeza do setor."
};
