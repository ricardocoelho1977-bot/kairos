# Kairos

Aplicação de relatórios fotográficos de obra (tablet e telefone Android), com funcionamento sem rede e sincronização com o Google Drive.

- Endereço: https://ricardocoelho1977-bot.github.io/kairos/
- Dados no aparelho (IndexedDB) e cópia no Google Drive, em `Aplicações/Kairos`, com a mesma estrutura do Stylos:
  - `Dados` — `kairos-dados.json`
  - `Imagens` — fotos do relatório, uma subpasta por obra
  - `Originais` — fotos em resolução total, uma subpasta por obra (enviadas só em Wi-Fi)
  - `PDF exportados` — relatórios enviados com o botão «☁ Drive»
- Acesso ao Drive só aos ficheiros criados pela própria app (`drive.file`).
- `sw.js` guarda a app no aparelho para abrir sem rede.

## Stylos (antes Caderno)

- Endereço: https://ricardocoelho1977-bot.github.io/kairos/caderno/
- Cadernos no aparelho (IndexedDB) e cópia no Google Drive, em `Aplicações/Stylos` (a pasta antiga `Aplicações/Caderno` muda de nome sozinha; `Dados` com um ficheiro por caderno, `Imagens`, `Originais`, `PDF exportados`).
- `caderno/sw.js` guarda a app e as bibliotecas de PDF no aparelho para abrir sem rede.
- «Importar cópia» lê o ficheiro .json criado pelo «Exportar tudo» do Caderno antigo (claude.ai).

## Cálculo de Cabos

Mudou para o repositório `cabos` (https://ricardocoelho1977-bot.github.io/cabos/). A pasta `cabos/` deste repositório só tem o aviso com a ligação para o endereço novo.
