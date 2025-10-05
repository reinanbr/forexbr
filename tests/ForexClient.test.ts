import { ForexClient } from '../src/ForexClient';

describe('ForexClient', () => {
  let client: ForexClient;

  beforeEach(() => {
    client = new ForexClient(); // Sem necessidade de API key!
  });

  describe('Construtor', () => {
    it('deve criar uma instância sem parâmetros', () => {
      expect(client).toBeInstanceOf(ForexClient);
    });

    it('deve aceitar baseUrl customizada', () => {
      const customClient = new ForexClient({
        baseUrl: 'https://custom-api.com'
      });
      expect(customClient).toBeInstanceOf(ForexClient);
    });
  });

  describe('getLatestRate', () => {
    it('deve retornar uma taxa de câmbio válida', async () => {
      const rate = await client.getLatestRate('USD', 'BRL');
      expect(typeof rate).toBe('number');
      expect(rate).toBeGreaterThan(0);
    });

    it('deve retornar taxa correta para USD -> BRL', async () => {
      const rate = await client.getLatestRate('USD', 'BRL');
      // Taxa real deve estar entre 4 e 7 BRL (intervalo razoável)
      expect(rate).toBeGreaterThan(4);
      expect(rate).toBeLessThan(7);
    });

    it('deve retornar taxa correta para BRL -> USD', async () => {
      const rate = await client.getLatestRate('BRL', 'USD');
      // Taxa inversa deve estar entre 0.1 e 0.3
      expect(rate).toBeGreaterThan(0.1);
      expect(rate).toBeLessThan(0.3);
    });

    it('deve lançar erro para moedas inválidas', async () => {
      await expect(client.getLatestRate('INVALID', 'BRL')).rejects.toThrow();
    });
  });

  describe('convert', () => {
    it('deve converter corretamente USD para BRL', async () => {
      const result = await client.convert(100, 'USD', 'BRL');
      // 100 USD deve ser entre 400 e 700 BRL
      expect(result).toBeGreaterThan(400);
      expect(result).toBeLessThan(700);
    });

    it('deve converter corretamente BRL para USD', async () => {
      const result = await client.convert(100, 'BRL', 'USD');
      // 100 BRL deve ser entre 10 e 30 USD
      expect(result).toBeGreaterThan(10);
      expect(result).toBeLessThan(30);
    });

    it('deve retornar o mesmo valor para mesma moeda', async () => {
      const result = await client.convert(100, 'USD', 'USD');
      expect(result).toBe(100);
    });

    it('deve arredondar para 2 casas decimais', async () => {
      const result = await client.convert(33.33, 'USD', 'BRL');
      // Verifica se tem apenas 2 casas decimais
      expect(result.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(2);
    });

    it('deve lançar erro para valores negativos', async () => {
      await expect(client.convert(-100, 'USD', 'BRL')).rejects.toThrow(
        'O valor a ser convertido deve ser positivo'
      );
    });

    it('deve aceitar valor zero', async () => {
      const result = await client.convert(0, 'USD', 'BRL');
      expect(result).toBe(0);
    });
  });

  describe('getExchangeRateInfo', () => {
    it('deve retornar informações completas da taxa', async () => {
      const info = await client.getExchangeRateInfo('USD', 'BRL');
      
      expect(info).toHaveProperty('base');
      expect(info).toHaveProperty('target');
      expect(info).toHaveProperty('rate');
      expect(info).toHaveProperty('timestamp');
      
      expect(info.base).toBe('USD');
      expect(info.target).toBe('BRL');
      expect(info.rate).toBeGreaterThan(0);
      expect(typeof info.timestamp).toBe('number');
    });

    it('deve ter timestamp válido', async () => {
      const info = await client.getExchangeRateInfo('EUR', 'BRL');
      const now = Date.now();
      
      expect(info.timestamp).toBeDefined();
      expect(info.timestamp!).toBeLessThanOrEqual(now);
      expect(info.timestamp!).toBeGreaterThan(now - 5000); // Menos de 5 segundos atrás
    });
  });

  describe('Validação de moedas', () => {
    it('deve funcionar com códigos de moeda em maiúsculas', async () => {
      const rate = await client.getLatestRate('USD', 'BRL');
      expect(rate).toBeGreaterThan(0);
    });

    it('deve lidar com pares de moedas diversos', async () => {
      const pairs = [
        ['USD', 'BRL'],
        ['EUR', 'USD'],
        ['GBP', 'EUR']
      ];

      for (const [from, to] of pairs) {
        const rate = await client.getLatestRate(from, to);
        expect(typeof rate).toBe('number');
        expect(rate).toBeGreaterThan(0);
      }
    });
  });
});
