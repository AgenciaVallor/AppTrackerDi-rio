# 🚀 Como colocar seu App no Ar (Vercel)

Seu projeto está pronto! O jeito mais fácil de colocar online na Vercel é usando o **Upload Manual** (sem precisar de comandos).

## Opção 1: Método Mais Fácil (Arrastar e Soltar)

1.  Acesse **[vercel.com/new](https://vercel.com/new)** e faça login.
2.  No final da página, procure por **"Import Third-Party Git Repository"** -> mas olhe abaixo, deve ter um link ou área para **"Deploy Manually"** ou você pode instalar o **Vercel CLI** (veja Opção 2 se não achar).
    *   *Nota:* A Vercel prioriza Git. O jeito mais garantido sem Git é instalar o programa deles.

## Opção 2: Instalando a ferramenta da Vercel (Recomendado)

Você já tem o Node.js instalado, então é muito rápido:

1.  Abra a pasta do projeto (`tracker-diario`).
2.  Clique com botão direito no vazio > **"Abrir no Terminal"** (ou PowerShell).
3.  Digite este comando e dê Enter:
    ```bash
    npm i -g vercel
    ```
4.  Depois de instalar, digite:
    ```bash
    vercel
    ```
5.  Siga os passos na tela (vá apertando **Enter** para tudo):
    *   Set up and deploy? **y** (Enter)
    *   Which scope? (Enter)
    *   Link to existing project? **N** (Enter)
    *   Project name? (Enter)
    *   In which directory? (Enter)
    *   Want to modify settings? **N** (Enter)

🚀 **Pronto!** Ele vai te dar um link (ex: `https://tracker-diario-xyz.vercel.app`). Esse é seu site oficial.

## Opção 3: Via GitHub (Profissional)

1.  Crie um repositório no [GitHub.com](https://github.com).
2.  Baixe o [GitHub Desktop](https://desktop.github.com/) e suba essa pasta lá.
3.  Vá na Vercel, clique em **"Add New Project"** e selecione o repositório do GitHub.
4.  Clique em **Deploy**.

---

### ✅ Checklist Pré-Deploy
- [x] Arquivo `vercel.json` criado (para o PWA atualizar direitinho).
- [x] Ícones na pasta `icons/` (Verifique se você colocou as imagens lá!).
- [x] `manifest.json` configurado.

**Dica:** Teste o link que a Vercel gerar no seu celular para ver o app funcionando e instalar na tela inicial!
