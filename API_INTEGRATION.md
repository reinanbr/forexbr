# Guia de Integração com APIs Forex

Este documento descreve como integrar a biblioteca `forexbr` com diferentes provedores de APIs de Forex.

## APIs Sugeridas

### 1. OpenExchangeRates (Recomendado)

**Website:** https://openexchangerates.org/

**Planos:** Gratuito até 1.000 requisições/mês

**Integração:**

```typescript
// src/ForexClient.ts - Modificação necessária

async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
  try {
    const response = await this.axiosInstance.get(
      `/latest.json?app_id=${this.apiKey}&base=${baseCurrency}&symbols=${targetCurrency}`
    );
    return response.data.rates[targetCurrency];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Erro ao buscar taxa de câmbio: ${error.message}`);
    }
    throw error;
  }
}
```

**Configuração no construtor:**

```typescript
constructor(options: ForexClientOptions) {
  this.apiKey = options.apiKey;
  this.baseUrl = options.baseUrl || 'https://openexchangerates.org/api';
  // ...
}
```

### 2. AlphaVantage

**Website:** https://www.alphavantage.co/

**Planos:** Gratuito até 500 requisições/dia

**Integração:**

```typescript
async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
  try {
    const response = await this.axiosInstance.get(
      `/query?function=CURRENCY_EXCHANGE_RATE&from_currency=${baseCurrency}&to_currency=${targetCurrency}&apikey=${this.apiKey}`
    );
    const rate = response.data['Realtime Currency Exchange Rate']['5. Exchange Rate'];
    return parseFloat(rate);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Erro ao buscar taxa de câmbio: ${error.message}`);
    }
    throw error;
  }
}
```

**Configuração no construtor:**

```typescript
constructor(options: ForexClientOptions) {
  this.apiKey = options.apiKey;
  this.baseUrl = options.baseUrl || 'https://www.alphavantage.co';
  // ...
}
```

### 3. Fixer.io

**Website:** https://fixer.io/

**Planos:** Gratuito até 100 requisições/mês

**Integração:**

```typescript
async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
  try {
    const response = await this.axiosInstance.get(
      `/latest?access_key=${this.apiKey}&base=${baseCurrency}&symbols=${targetCurrency}`
    );
    return response.data.rates[targetCurrency];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Erro ao buscar taxa de câmbio: ${error.message}`);
    }
    throw error;
  }
}
```

**Configuração no construtor:**

```typescript
constructor(options: ForexClientOptions) {
  this.apiKey = options.apiKey;
  this.baseUrl = options.baseUrl || 'https://api.fixer.io';
  // ...
}
```

### 4. ExchangeRate-API (Gratuito)

**Website:** https://www.exchangerate-api.com/

**Planos:** Gratuito até 1.500 requisições/mês

**Integração:**

```typescript
async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
  try {
    const response = await this.axiosInstance.get(
      `/v6/${this.apiKey}/pair/${baseCurrency}/${targetCurrency}`
    );
    return response.data.conversion_rate;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Erro ao buscar taxa de câmbio: ${error.message}`);
    }
    throw error;
  }
}
```

**Configuração no construtor:**

```typescript
constructor(options: ForexClientOptions) {
  this.apiKey = options.apiKey;
  this.baseUrl = options.baseUrl || 'https://v6.exchangerate-api.com';
  // ...
}
```

## Como Escolher

| Provider | Requisições Grátis | Melhor Para | Documentação |
|----------|-------------------|-------------|--------------|
| OpenExchangeRates | 1.000/mês | Projetos pequenos/médios | ⭐⭐⭐⭐⭐ |
| AlphaVantage | 500/dia | Desenvolvimento | ⭐⭐⭐⭐ |
| Fixer.io | 100/mês | Testes | ⭐⭐⭐⭐ |
| ExchangeRate-API | 1.500/mês | Projetos pessoais | ⭐⭐⭐⭐⭐ |

## Configuração Recomendada

Para facilitar a troca entre diferentes APIs, você pode criar uma interface adaptadora:

```typescript
// src/adapters/IForexProvider.ts
export interface IForexProvider {
  getRate(base: string, target: string): Promise<number>;
}

// src/adapters/OpenExchangeRatesAdapter.ts
export class OpenExchangeRatesAdapter implements IForexProvider {
  async getRate(base: string, target: string): Promise<number> {
    // Implementação específica
  }
}
```

## Tratamento de Erros

Sempre trate os seguintes casos:

1. **Limite de requisições excedido**
2. **Moeda inválida**
3. **Timeout de rede**
4. **API Key inválida**

Exemplo:

```typescript
async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
  try {
    const response = await this.axiosInstance.get(/* ... */);
    return response.data.rates[targetCurrency];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 429) {
        throw new Error('Limite de requisições excedido. Aguarde e tente novamente.');
      }
      if (error.response?.status === 401) {
        throw new Error('API Key inválida');
      }
      throw new Error(`Erro ao buscar taxa de câmbio: ${error.message}`);
    }
    throw error;
  }
}
```

## Cache (Opcional)

Para reduzir o número de requisições, considere implementar cache:

```typescript
private cache: Map<string, { rate: number; timestamp: number }> = new Map();
private cacheDuration = 60000; // 1 minuto

async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
  const cacheKey = `${baseCurrency}-${targetCurrency}`;
  const cached = this.cache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
    return cached.rate;
  }
  
  const rate = await this.fetchRate(baseCurrency, targetCurrency);
  this.cache.set(cacheKey, { rate, timestamp: Date.now() });
  
  return rate;
}
```

## Próximos Passos

1. Escolha sua API preferida
2. Obtenha uma chave de API gratuita
3. Modifique `src/ForexClient.ts` com a integração apropriada
4. Teste com `npm run example`
5. Execute os testes com `npm test`
