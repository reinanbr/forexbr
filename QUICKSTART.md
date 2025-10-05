# Início Rápido - ForexBR

## Instalação Rápida

```bash
# Clonar ou criar o projeto
cd forexbr

# Instalar dependências
npm install
```

## Comandos Disponíveis

### Desenvolvimento

```bash
# Compilar TypeScript
npm run build

# Executar exemplo
npm run example

# Verificar tipos (sem compilar)
npm run lint
```

### Testes

```bash
# Executar todos os testes
npm test

# Testes em modo watch (desenvolvimento)
npm run test:watch

# Gerar relatório de cobertura
npm run test:coverage
```

### Uso Básico

```typescript
import { ForexClient } from 'forexbr';

const client = new ForexClient({ apiKey: 'sua-chave' });

// Obter taxa
const rate = await client.getLatestRate('USD', 'BRL');

// Converter
const value = await client.convert(100, 'USD', 'BRL');
```

### Estrutura de Arquivos

```
forexbr/
├── src/
│   ├── ForexClient.ts    # Classe principal
│   └── index.ts          # Exports
├── tests/
│   └── ForexClient.test.ts
├── example.ts            # Exemplo de uso
├── package.json
└── tsconfig.json
```

### Próximos Passos

1. **Obter API Key**: Visite [API_INTEGRATION.md](./API_INTEGRATION.md)
2. **Configurar .env**: Copie `.env.example` para `.env`
3. **Integrar API**: Modifique `src/ForexClient.ts`
4. **Testar**: Execute `npm test`
5. **Publicar**: `npm publish`

### Publicar no NPM

```bash
# Login no NPM
npm login

# Publicar
npm publish

# Ou publicar com tag
npm publish --tag beta
```

### Checklist Antes de Publicar

- [ ] Todos os testes passando (`npm test`)
- [ ] Build sem erros (`npm run build`)
- [ ] README.md atualizado
- [ ] CHANGELOG.md atualizado
- [ ] Versão atualizada no `package.json`
- [ ] API key de exemplo removida
- [ ] `.gitignore` configurado

### Recursos Úteis

- 📖 [README.md](./README.md) - Documentação completa
- 🔧 [API_INTEGRATION.md](./API_INTEGRATION.md) - Guia de integração
- 🤝 [CONTRIBUTING.md](./CONTRIBUTING.md) - Guia de contribuição
- 📝 [CHANGELOG.md](./CHANGELOG.md) - Histórico de versões

### Solução de Problemas

#### Erro ao executar exemplo
```bash
# Certifique-se que ts-node está instalado
npm install --save-dev ts-node

# Execute com configuração específica
npm run example
```

#### Testes falhando
```bash
# Limpe cache do Jest
npx jest --clearCache

# Execute novamente
npm test
```

#### Build com erros
```bash
# Limpe a pasta dist
rm -rf dist

# Compile novamente
npm run build
```

### Suporte

- 🐛 [Reportar Bug](https://github.com/seu-usuario/forexbr/issues)
- 💡 [Sugerir Recurso](https://github.com/seu-usuario/forexbr/issues)
- 📧 Contato via Issues do GitHub

---

**Pronto para começar?** Execute `npm run example` e veja a biblioteca em ação! 🚀
