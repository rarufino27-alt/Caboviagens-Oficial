# CABO VIAGENS — Calculadora de viagens

Versão adaptada da calculadora original para a identidade visual CABO VIAGENS.

## Identidade visual
- Azul-marinho: `#07366D`
- Azul: `#0878D1`
- Turquesa: `#08BFAE`
- Branco: `#FFFFFF`
- Fontes: Inter (interface) e Montserrat (marca/títulos)
- Logotipo: `icons/cabo-viagens-logo.png`

## Publicar no GitHub Pages
1. Crie um repositório no GitHub, por exemplo `cabo-viagens`.
2. Extraia o conteúdo deste ZIP.
3. Envie **todo o conteúdo desta pasta** para a raiz do repositório (o `index.html` deve ficar na raiz).
4. Em Settings → Pages, selecione `Deploy from a branch`, escolha `main` e `/ (root)`.
5. Salve e aguarde a publicação.

## Observações importantes
- Os arquivos JSON de tarifas em `data/` foram preservados.
- A lógica de cálculo e seleção de viagem foi preservada.
- O número de WhatsApp configurado no código original foi mantido: `O passageiro escolhe o contato diretamente no WhatsApp.`. Confirme se esse é o número oficial de atendimento do CABO VIAGENS antes de divulgar o site.
- A versão PWA usa `manifest.json` e `service-worker.js`.

## Estrutura
- `index.html`: interface principal e fluxo da calculadora.
- `core/` e `js/`: lógica e cálculo.
- `data/`: tabelas de localidades e tarifas.
- `css/` e `theme/`: estilos.
- `icons/`: logotipo e ícones da aplicação.
