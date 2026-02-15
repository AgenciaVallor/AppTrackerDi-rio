# Tracker Diário - PWA de Rastreamento de Hábitos

## 🚀 Projeto Criado

Um PWA completo e funcional para rastreamento de hábitos (nicho NoFap/porn quit) com design neutro e discreto.

## 📁 Estrutura do Projeto

```
tracker-diario/
├── index.html          ✅ Criado
├── app.js              ✅ Criado
├── style.css           ✅ Criado
├── manifest.json       ✅ Criado
├── sw.js               ✅ Criado (Service Worker)
└── icons/
    ├── icon-192.png    ⚠️ PENDENTE
    └── icon-512.png    ⚠️ PENDENTE
```

## ⚠️ AÇÃO NECESSÁRIA: Adicionar Ícones

Os ícones não puderam ser gerados automaticamente. Você precisa adicionar manualmente:

### Opção 1: Usar Ícones Genéricos (Recomendado)
1. Acesse: https://www.flaticon.com/search?word=calendar
2. Baixe um ícone de calendário ou escudo verde/neutro
3. Redimensione para 192x192 e 512x512 pixels
4. Salve como `icon-192.png` e `icon-512.png` na pasta `icons/`

### Opção 2: Criar com Canva
1. Acesse: https://www.canva.com
2. Crie um design 512x512px
3. Use um ícone de calendário/escudo verde (#10b981)
4. Exporte em PNG e redimensione para 192x192 também

### Opção 3: Usar Placeholder Temporário
Por enquanto, você pode usar qualquer imagem PNG quadrada e renomear.

## 🧪 Como Testar

### No Desktop:
1. Abra `index.html` diretamente no navegador Chrome/Firefox
2. Teste o login fake (qualquer nome + 4 dígitos)
3. Marque dias como "limpo" ou "recaí"
4. Teste o journal criptografado

### No Mobile (Android/iOS):
1. Hospede o projeto (veja seção Deploy abaixo)
2. Acesse a URL no navegador mobile
3. No Chrome: Menu → "Adicionar à tela inicial"
4. No Safari (iOS): Compartilhar → "Adicionar à Tela de Início"

## 🌐 Deploy Rápido (Grátis)

### Vercel (Recomendado):
```bash
npm i -g vercel
cd tracker-diario
vercel
```

### Netlify:
1. Arraste a pasta `tracker-diario` para https://app.netlify.com/drop
2. Pronto! URL gerada automaticamente

### GitHub Pages:
1. Crie um repo no GitHub
2. Faça upload dos arquivos
3. Ative GitHub Pages nas configurações

## 🔒 Recursos Implementados

✅ **Login Fake** - Privacidade total, sem backend  
✅ **Streak Logic** - Contagem de dias limpos consecutivos  
✅ **Histórico Visual** - Últimos 30 dias com ✓/✗  
✅ **Journal Criptografado** - Entradas secretas com CryptoJS  
✅ **Micro-vitórias** - Badges em 3, 7, 14, 30, 60, 90 dias  
✅ **PWA Completo** - Instalável e funciona offline  
✅ **Reset Discreto** - Botão para recomeçar do zero  
✅ **Responsivo** - Funciona em mobile e desktop  

## 💰 Próximos Passos para Monetização

1. **Deploy** - Hospede no Vercel/Netlify (grátis)
2. **Adicione Premium** - Botão "Desbloquear Premium" com link Pix/Gumroad
3. **Features Premium** (sugestões):
   - Dark mode
   - Export PDF do histórico
   - Gráficos de progresso
   - Notificações push
4. **Marketing**:
   - Poste em grupos Telegram NoFap BR
   - Reddit r/NoFapBR
   - Copy discreto: "App privado pra rastrear hábitos difíceis"

## 🔧 Customizações Fáceis

### Mudar cores:
- Edite `manifest.json` → `theme_color`
- No `index.html`, troque classes `bg-green-600` por outra cor Tailwind

### Mudar nome do app:
- `index.html` → `<title>` e `<h1>`
- `manifest.json` → `name` e `short_name`

### Mudar chave de criptografia:
- `app.js` → `SECRET_KEY` (linha 2)

## 📝 Notas Técnicas

- **Sem backend** - Tudo roda no navegador (localStorage)
- **Privacidade total** - Dados nunca saem do dispositivo
- **Offline-first** - Service Worker cacheia tudo
- **Zero dependências** - Só CDNs (Tailwind + CryptoJS)

## 🐛 Troubleshooting

**Service Worker não registra?**
- Precisa servir via HTTPS ou localhost
- Use `python -m http.server 8000` ou extensão Live Server

**Ícones não aparecem?**
- Verifique se os arquivos PNG estão na pasta `icons/`
- Limpe o cache do navegador

**PWA não instala no mobile?**
- Precisa estar hospedado (não funciona com file://)
- Verifique se manifest.json está acessível

---

**Criado em:** 2026-02-14  
**Tecnologias:** HTML5, Tailwind CSS, Vanilla JS, PWA, CryptoJS  
**Licença:** Use como quiser, monetize à vontade! 💰
