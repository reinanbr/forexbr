# Checklist de Publicação no NPM

Antes de publicar a biblioteca `forexbr` no NPM, siga este checklist:

## ✅ Pré-requisitos

### 1. Conta no NPM
- [ ] Criar conta em https://www.npmjs.com/
- [ ] Verificar email
- [ ] Configurar autenticação de dois fatores (recomendado)

### 2. Login Local
```bash
npm login
# Digite: username, password, email, OTP (se 2FA ativado)
```

### 3. Verificar Disponibilidade do Nome
```bash
npm search forexbr
```
Se o nome já existe, considere:
- `@seu-usuario/forexbr`
- `forexbr-utils`
- `forex-brazil`

## 📝 Configurações Necessárias

### 1. Atualizar package.json

```json
{
  "name": "forexbr",  // ou nome alternativo se já existir
  "version": "1.0.0",
  "description": "Biblioteca JavaScript/TypeScript para dados e conversão de moedas Forex",
  "author": "Seu Nome <seu.email@exemplo.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/seu-usuario/forexbr"
  },
  "bugs": {
    "url": "https://github.com/seu-usuario/forexbr/issues"
  },
  "homepage": "https://github.com/seu-usuario/forexbr#readme"
}
```

### 2. Escolher e Integrar API Real

Veja [API_INTEGRATION.md](./API_INTEGRATION.md) e escolha:

- [ ] OpenExchangeRates
- [ ] AlphaVantage
- [ ] ExchangeRate-API
- [ ] Outro

**Importante:** Remova dados mockados antes de publicar!

### 3. Criar Repositório Git

```bash
git init
git add .
git commit -m "feat: versão inicial da biblioteca forexbr"
git branch -M main
git remote add origin https://github.com/seu-usuario/forexbr.git
git push -u origin main
```

### 4. Criar Releases/Tags

```bash
git tag v1.0.0
git push origin v1.0.0
```

## 🧪 Testes Finais

### Executar todos os testes
```bash
npm test
```
- [ ] Todos os testes passando ✅
- [ ] Cobertura > 80% ✅

### Verificar build
```bash
npm run build
```
- [ ] Build sem erros ✅
- [ ] Arquivos gerados em `dist/` ✅

### Testar instalação local
```bash
npm pack
# Isso cria um arquivo .tgz

# Em outro projeto de teste:
npm install /caminho/para/forexbr-1.0.0.tgz
```

## 📄 Documentação

- [ ] README.md completo e atualizado
- [ ] Exemplos de uso funcionando
- [ ] CHANGELOG.md com versão 1.0.0
- [ ] LICENSE presente (MIT)
- [ ] API_INTEGRATION.md com instruções claras
- [ ] Badges no README (opcional)

### Adicionar Badges (Opcional)

```markdown
[![npm version](https://badge.fury.io/js/forexbr.svg)](https://www.npmjs.com/package/forexbr)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue.svg)](https://www.typescriptlang.org/)
```

## 🚀 Publicação

### Primeira Publicação

```bash
# Verificar o que será publicado
npm publish --dry-run

# Publicar
npm publish
```

### Publicação com Escopo (se nome não disponível)

```bash
# Primeiro, altere o nome no package.json para @seu-usuario/forexbr
npm publish --access public
```

### Publicação Beta (Recomendado para primeira vez)

```bash
# Altere version para 1.0.0-beta.1
npm publish --tag beta

# Usuários instalam com:
npm install forexbr@beta
```

## ⚠️ Verificações de Segurança

### Antes de Publicar

- [ ] Remover todos os console.log() desnecessários
- [ ] Nenhuma API key hardcoded no código
- [ ] .gitignore configurado corretamente
- [ ] Arquivos sensíveis não incluídos (verifique com `npm pack`)
- [ ] Dependências de produção minimizadas

### Verificar Vulnerabilidades

```bash
npm audit
npm audit fix  # Se houver vulnerabilidades
```

## 📦 Arquivos Incluídos na Publicação

Verifique `package.json`:

```json
{
  "files": [
    "dist",
    "README.md",
    "LICENSE"
  ]
}
```

O NPM incluirá automaticamente:
- package.json
- README.md
- LICENSE
- Arquivos listados em "files"

O NPM **NÃO** incluirá (através do .gitignore):
- node_modules/
- src/ (apenas dist/)
- tests/
- .env

## 🎯 Pós-Publicação

### Verificar Publicação

1. Acesse: https://www.npmjs.com/package/forexbr
2. Verifique se todos os arquivos estão corretos
3. Teste a documentação exibida

### Testar Instalação

```bash
# Em um projeto novo
npm install forexbr

# Teste o import
node -e "const {ForexClient} = require('forexbr'); console.log(ForexClient)"
```

### Divulgação

- [ ] Criar release no GitHub
- [ ] Atualizar README com badge do NPM
- [ ] Compartilhar nas redes sociais
- [ ] Criar exemplos adicionais
- [ ] Escrever artigo/tutorial (opcional)

## 📊 Monitoramento

### Estatísticas

- Downloads: https://www.npmjs.com/package/forexbr
- npm trends: https://npmtrends.com/forexbr

### Manutenção

- Responder issues no GitHub
- Revisar pull requests
- Manter dependências atualizadas
- Corrigir bugs reportados

## 🔄 Atualizações Futuras

### Versioning

```bash
# Patch (1.0.0 -> 1.0.1)
npm version patch
npm publish

# Minor (1.0.0 -> 1.1.0)
npm version minor
npm publish

# Major (1.0.0 -> 2.0.0)
npm version major
npm publish
```

### Deprecar Versão Antiga

```bash
npm deprecate forexbr@1.0.0 "Versão desatualizada, use 1.1.0+"
```

## ❌ Despublicar (Usar com Cuidado!)

```bash
# Apenas nas primeiras 72 horas
npm unpublish forexbr@1.0.0

# Ou todo o pacote
npm unpublish forexbr --force
```

⚠️ **Atenção:** Despublicar pode quebrar projetos que dependem da sua biblioteca!

## 📞 Suporte

- NPM Docs: https://docs.npmjs.com/
- NPM Support: https://www.npmjs.com/support
- GitHub Issues: Para reportar problemas

---

**Boa sorte com sua publicação! 🎉**

Lembre-se: A primeira publicação pode ser intimidante, mas você pode sempre:
1. Publicar como beta primeiro
2. Publicar com escopo (@seu-usuario/forexbr)
3. Pedir review da comunidade antes

**Quando estiver pronto, execute:**
```bash
npm publish
```
