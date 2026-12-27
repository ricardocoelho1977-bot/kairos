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

- Endereço: https://ricardocoelho1977-bot.github.io/kairos/cabos/
- Escolhe a secção de cabos elétricos (Ib, In, Iz, I2 e queda de tensão). Valores dos cabos da folha «Calculo Cabos Final Ricardo.xlsx» (quedas a cos φ 0,8); regras das RTIEBT (433.2, 523.6, 525 e quadro 52O) e Iz por modo de instalação (quadros 52-C, 52-D e 52-E; IEC 60364-5-52 em tubo acima de 120 mm² e no agrupamento de cabos enterrados).
- As tabelas de cabos são só de consulta; os últimos dados escritos ficam no aparelho (localStorage). Não sincroniza com o Google Drive.
- `cabos/sw.js` guarda a app no aparelho para abrir sem rede.
