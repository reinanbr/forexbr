# Contribuindo para ForexBR

Obrigado por considerar contribuir para o ForexBR! 🎉

## Como Contribuir

### 1. Reportar Bugs

Abra uma issue incluindo:
- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado vs. atual
- Versão do Node.js e da biblioteca
- Código de exemplo (se aplicável)

### 2. Sugerir Melhorias

Abra uma issue com:
- Descrição da funcionalidade
- Casos de uso
- Exemplos de como seria usada

### 3. Enviar Pull Requests

1. **Fork** o repositório
2. **Clone** seu fork: `git clone https://github.com/seu-usuario/forexbr.git`
3. **Crie uma branch**: `git checkout -b feature/minha-funcionalidade`
4. **Faça suas alterações**
5. **Execute os testes**: `npm test`
6. **Verifique a cobertura**: `npm run test:coverage`
7. **Compile o projeto**: `npm run build`
8. **Commit suas mudanças**: `git commit -m 'feat: adiciona nova funcionalidade'`
9. **Push para sua branch**: `git push origin feature/minha-funcionalidade`
10. **Abra um Pull Request**

## Padrões de Código

### Commits

Seguimos o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Apenas documentação
- `style:` - Formatação, ponto e vírgula, etc.
- `refactor:` - Refatoração de código
- `test:` - Adição ou correção de testes
- `chore:` - Tarefas de manutenção

Exemplos:
```
feat: adiciona suporte para múltiplas moedas
fix: corrige erro de arredondamento em conversões
docs: atualiza README com exemplos de uso
```

### TypeScript

- Use tipagem forte sempre que possível
- Evite `any` - prefira `unknown` quando necessário
- Documente interfaces e classes públicas com JSDoc
- Mantenha funções pequenas e focadas

### Testes

- Todo código novo deve ter testes
- Mantenha cobertura acima de 80%
- Use nomes descritivos para os testes
- Siga o padrão AAA (Arrange, Act, Assert)

Exemplo:
```typescript
describe('ForexClient', () => {
  describe('convert', () => {
    it('deve converter corretamente USD para BRL', async () => {
      // Arrange
      const client = new ForexClient({ apiKey: 'test' });
      
      // Act
      const result = await client.convert(100, 'USD', 'BRL');
      
      // Assert
      expect(result).toBe(525);
    });
  });
});
```

## Estrutura do Projeto

```
forexbr/
├── src/
│   ├── ForexClient.ts    # Classe principal
│   └── index.ts          # Ponto de entrada
├── tests/
│   └── ForexClient.test.ts
├── dist/                 # Gerado após build
├── example.ts            # Exemplo de uso
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Checklist para Pull Request

- [ ] Código segue os padrões do projeto
- [ ] Testes foram adicionados/atualizados
- [ ] Todos os testes passam (`npm test`)
- [ ] Cobertura de código mantida/melhorada
- [ ] Documentação atualizada (README, JSDoc, etc.)
- [ ] Commits seguem Conventional Commits
- [ ] Build executa sem erros (`npm run build`)
- [ ] Não há warnings do TypeScript

## Desenvolvendo Localmente

```bash
# Instalar dependências
npm install

# Executar testes em modo watch
npm run test:watch

# Compilar TypeScript
npm run build

# Executar exemplo
npm run example

# Ver cobertura de testes
npm run test:coverage
```

## Adicionando Novos Recursos

### Exemplo: Adicionar suporte para histórico de taxas

1. **Adicione a interface** em `src/ForexClient.ts`:
```typescript
export interface HistoricalRate {
  date: string;
  rate: number;
}
```

2. **Implemente o método**:
```typescript
async getHistoricalRate(
  baseCurrency: string,
  targetCurrency: string,
  date: string
): Promise<HistoricalRate> {
  // Implementação
}
```

3. **Adicione testes** em `tests/ForexClient.test.ts`:
```typescript
describe('getHistoricalRate', () => {
  it('deve retornar taxa histórica', async () => {
    // Teste
  });
});
```

4. **Atualize a documentação** no `README.md`

## Dúvidas?

Abra uma issue com a tag `question` ou entre em contato através das issues do projeto.

## Código de Conduta

Seja respeitoso e construtivo em todas as interações. Este é um projeto open source mantido por voluntários.

---

Agradecemos sua contribuição! 🚀
