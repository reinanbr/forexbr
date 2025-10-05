import axios, { AxiosInstance } from 'axios';

/**
 * Interface para as opções de configuração do ForexClient
 */
export interface ForexClientOptions {
  apiKey?: string;
  baseUrl?: string;
}

/**
 * Interface para a resposta de taxa de câmbio
 */
export interface ExchangeRateResponse {
  base: string;
  target: string;
  rate: number;
  timestamp?: number;
}

/**
 * Cliente Forex integrado à AwesomeAPI (https://economia.awesomeapi.com.br)
 * 
 * API gratuita brasileira para cotações de moedas em tempo real.
 * Não requer chave de API!
 * 
 * @example
 * ```typescript
 * const client = new ForexClient();
 * const rate = await client.getLatestRate('USD', 'BRL');
 * console.log(`1 USD = ${rate} BRL`);
 * 
 * const converted = await client.convert(100, 'USD', 'BRL');
 * console.log(`100 USD = ${converted} BRL`);
 * ```
 */
export class ForexClient {
  private baseUrl: string;
  private axiosInstance: AxiosInstance;

  /**
   * Cria uma nova instância do ForexClient
   * 
   * @param options - Opções de configuração (opcional)
   * @param options.baseUrl - URL base da API (opcional, padrão: AwesomeAPI)
   * 
   * @remarks
   * Esta biblioteca usa a AwesomeAPI brasileira, que é gratuita e não requer API key.
   * URL: https://economia.awesomeapi.com.br
   */
  constructor(options: ForexClientOptions = {}) {
    this.baseUrl = options.baseUrl || 'https://economia.awesomeapi.com.br/json/daily';
    
    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
  }

  /**
   * Obtém a taxa de câmbio mais recente entre duas moedas (usando AwesomeAPI)
   * 
   * @param baseCurrency - Código da moeda base (ex: 'USD', 'EUR')
   * @param targetCurrency - Código da moeda alvo (ex: 'BRL', 'USD')
   * @returns Taxa de câmbio atual (bid)
   * 
   * @example
   * ```typescript
   * const rate = await client.getLatestRate('USD', 'BRL');
   * console.log(`1 USD = ${rate} BRL`);
   * ```
   */
  async getLatestRate(baseCurrency: string, targetCurrency: string): Promise<number> {
    try {
      const pair = `${baseCurrency}-${targetCurrency}`.toUpperCase();
      const response = await this.axiosInstance.get(`/${pair}/1`);

      if (!Array.isArray(response.data) || response.data.length === 0) {
        throw new Error(`Sem dados disponíveis para o par ${pair}`);
      }

      // Pega a cotação mais recente (bid = preço de compra)
      const latest = response.data[0];
      const rate = parseFloat(latest.bid);

      if (isNaN(rate)) {
        throw new Error(`Valor de taxa inválido recebido da API (${latest.bid})`);
      }

      return rate;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Erro ao buscar taxa de câmbio: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Converte um valor de uma moeda para outra com base na taxa mais recente
   * 
   * @param amount - Valor a ser convertido
   * @param from - Código da moeda de origem
   * @param to - Código da moeda de destino
   * @returns Valor convertido
   * 
   * @example
   * ```typescript
   * const converted = await client.convert(100, 'USD', 'BRL');
   * console.log(`100 USD = ${converted} BRL`);
   * ```
   */
  async convert(amount: number, from: string, to: string): Promise<number> {
    if (amount < 0) {
      throw new Error('O valor a ser convertido deve ser positivo');
    }

    if (from === to) {
      return amount;
    }

    const rate = await this.getLatestRate(from, to);
    return Number((amount * rate).toFixed(2));
  }

  /**
   * Obtém informações detalhadas sobre a taxa de câmbio
   * 
   * @param baseCurrency - Código da moeda base
   * @param targetCurrency - Código da moeda alvo
   * @returns Objeto com informações detalhadas da taxa
   * 
   * @example
   * ```typescript
   * const info = await client.getExchangeRateInfo('EUR', 'BRL');
   * console.log(info);
   * // { base: 'EUR', target: 'BRL', rate: 5.71, timestamp: 1696531200000 }
   * ```
   */
  async getExchangeRateInfo(
    baseCurrency: string,
    targetCurrency: string
  ): Promise<ExchangeRateResponse> {
    const rate = await this.getLatestRate(baseCurrency, targetCurrency);
    
    return {
      base: baseCurrency,
      target: targetCurrency,
      rate,
      timestamp: Date.now()
    };
  }
}
