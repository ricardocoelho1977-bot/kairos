# Regras para alterar a Kairos e o Stylos

Este repositório tem duas apps do Ricardo: a Kairos (`index.html`) e o Stylos, antes chamado Caderno (`caderno/index.html`; a pasta e os nomes internos `caderno` ficam iguais para não perder os dados nem a app instalada). O Cálculo de Cabos tem o seu próprio repositório (`cabos`); aqui só fica um aviso na pasta `cabos/`. Responde sempre em português de Portugal.

Antes de publicar qualquer alteração (commit e push), faz sempre estes passos, sem esperar que o Ricardo peça:

1. **Código repetido e a mais.** Substitui o código que muda e apaga o que deixa de ser usado, em vez de acrescentar por cima. Procura nas duas apps:
   - linhas e blocos iguais em mais de um sítio;
   - funções definidas duas vezes;
   - funções e variáveis que já não são usadas.

   Junta o que estiver repetido numa só função.
2. **Interface.** Carrega a skill `anthropic-skills:web-design-guidelines` com a ferramenta Skill e revê com ela as partes alteradas. Usa também a `anthropic-skills:frontend-design` quando houver ecrãs novos ou mudanças de aspeto.
3. **Testes.** Faz `node --check` ao script das duas páginas. Testa o que mudou no navegador (Playwright com `/usr/bin/google-chrome`). Se mexeres na sincronização, usa um Google Drive simulado com dois aparelhos.
4. **Resposta ao Ricardo.** Diz o que verificaste em cada um destes passos.

As skills instaladas aparecem na lista de skills da sessão. Confirma lá antes de dizeres que uma skill não está disponível.

## Google Drive (Kairos e Stylos)

`Aplicações/<App>/` contém as pastas `Dados`, `Imagens`, `Originais` e `PDF exportados`. As apps usam a permissão `drive.file`: só veem as pastas e os ficheiros que elas próprias criaram.

## Análise de fotos (Kairos)

`f.an` é a hora em que o Ricardo pediu a análise de uma foto. Depois de guardar o relatório no OneDrive, junta a `analises.json` uma linha `"id@an": hora` (milissegundos) por foto e publica: a foto passa a verde e aparece o aviso dentro da obra. O repositório é público: nesse ficheiro só entram códigos e horas, nunca nomes de obras, locais ou legendas.
