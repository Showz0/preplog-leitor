# PrepLog — aplicativo de acesso ao cadastro

Aplicativo web instalável (PWA) com a identidade visual PrepLog. A tela inicial apresenta a marca e abre o cadastro hospedado no Google Apps Script.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `preplog-app`).
2. Envie **todos os arquivos e a pasta `assets`** deste projeto para a raiz do repositório.
3. No GitHub, entre em **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)` e salve.
6. Aguarde a publicação. O GitHub mostrará o endereço do aplicativo.

## Instalar no leitor

- Abra o endereço do GitHub Pages no navegador do leitor.
- Em Android/Chrome, use o menu ⋮ → **Instalar app** ou **Adicionar à tela inicial**.
- Se o leitor tiver um navegador próprio sem suporte a PWA, use o endereço como atalho/favorito ou abra no Chrome.

## Observações importantes

- O botão **Abrir cadastro** leva ao link fornecido e abre em outra aba/janela.
- O cadastro original continua sendo executado pelo Google Apps Script; este projeto não altera formulários, planilhas, permissões ou regras do sistema.
- O portal pode exigir login corporativo. A conta precisa ter permissão para acessar o Google Apps Script.
- A tela inicial pode abrir offline depois de carregada, mas o cadastro exige internet.
- Para atualizar a tela, publique os arquivos atualizados no GitHub. Se uma versão antiga continuar aparecendo, feche e abra o app novamente.
