# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2025-10-05

### Adicionado
- 🎉 Versão inicial da biblioteca ForexBR
- ✨ Classe `ForexClient` para gerenciar operações Forex
- 🔄 Método `getLatestRate()` para obter taxa de câmbio
- 💱 Método `convert()` para converter valores entre moedas
- 📊 Método `getExchangeRateInfo()` para informações detalhadas
- 🧪 Suíte completa de testes com Jest
- 📝 Documentação completa no README
- 🔧 Configuração TypeScript para ESM
- 📦 Pronto para publicação no NPM
- 🎯 Suporte para Node.js e navegadores
- 🔒 Tipagem completa com TypeScript
- 📖 Exemplos de uso e integração
- 🛠️ Guia de integração com APIs populares

### Recursos Planejados

#### [1.1.0] - Próxima versão
- [ ] Cache de taxas para reduzir requisições
- [ ] Suporte para múltiplas moedas em uma única requisição
- [ ] Histórico de taxas de câmbio
- [ ] Webhook para notificações de mudanças de taxa
- [ ] CLI para conversões via terminal

#### [1.2.0] - Futuro
- [ ] Suporte para criptomoedas
- [ ] Gráficos de tendência de taxas
- [ ] Previsões baseadas em histórico
- [ ] Alertas de taxa de câmbio
- [ ] Integração com mais provedores de API

## Como versionar

- **MAJOR** (X.0.0): Mudanças incompatíveis na API
- **MINOR** (1.X.0): Novas funcionalidades compatíveis
- **PATCH** (1.0.X): Correções de bugs compatíveis

---

[1.0.0]: https://github.com/seu-usuario/forexbr/releases/tag/v1.0.0
