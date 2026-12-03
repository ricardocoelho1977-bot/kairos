# Kairos

Aplicação de relatórios fotográficos de obra (tablet e telefone Android), com funcionamento sem rede e sincronização com o Google Drive.

- Endereço: https://ricardocoelho1977-bot.github.io/kairos/
- Dados no aparelho (IndexedDB) e cópia no Google Drive, em `Aplicações/Kairos` (`kairos-dados.json` e uma pasta de fotos por obra).
- Acesso ao Drive só aos ficheiros criados pela própria app (`drive.file`).
- `sw.js` guarda a app no aparelho para abrir sem rede.

## Caderno

- Endereço: https://ricardocoelho1977-bot.github.io/kairos/caderno/
- Cadernos no aparelho (IndexedDB) e cópia no Google Drive, em `Aplicações/Caderno` (`Dados` com um ficheiro por caderno, `Imagens`, `Originais`, `PDF exportados`).
- `caderno/sw.js` guarda a app e as bibliotecas de PDF no aparelho para abrir sem rede.
- «Importar cópia» lê o ficheiro .json criado pelo «Exportar tudo» do Caderno antigo (claude.ai).
