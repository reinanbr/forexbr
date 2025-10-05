/**
 * Exemplo de uso da biblioteca AwesomeAPI Forex
 * 
 * A AwesomeAPI é GRATUITA e não requer API key!
 * 
 * Para executar este exemplo:
 * 1. Execute: npm run example
 */

import { ForexClient } from './src/ForexClient';

async function main() {
  // Cria uma instância do cliente (sem necessidade de API key!)
  const client = new ForexClient();

  console.log('=== Exemplo de uso da biblioteca AwesomeAPI Forex ===');
  console.log('ℹ️  API Gratuita - Sem necessidade de chave de API!\n');

  try {
    // Exemplo 1: Obter taxa de câmbio USD -> BRL
    console.log('1. Obtendo taxa de câmbio USD para BRL:');
    const usdBrlRate = await client.getLatestRate('USD', 'BRL');
    console.log(`   Taxa: 1 USD = ${usdBrlRate} BRL\n`);

    // Exemplo 2: Converter valores
    console.log('2. Convertendo 100 USD para BRL:');
    const converted = await client.convert(100, 'USD', 'BRL');
    console.log(`   Resultado: 100 USD = ${converted} BRL\n`);

    // Exemplo 3: Obter informações detalhadas EUR -> BRL
    console.log('3. Obtendo informações detalhadas EUR para BRL:');
    const info = await client.getExchangeRateInfo('EUR', 'BRL');
    console.log(`   Moeda base: ${info.base}`);
    console.log(`   Moeda alvo: ${info.target}`);
    console.log(`   Taxa: ${info.rate}`);
    console.log(`   Timestamp: ${new Date(info.timestamp!).toLocaleString('pt-BR')}\n`);

    // Exemplo 4: Múltiplas conversões
    console.log('4. Múltiplas conversões:');
    const amounts = [50, 100, 500, 1000];
    for (const amount of amounts) {
      const result = await client.convert(amount, 'USD', 'BRL');
      console.log(`   ${amount} USD = ${result} BRL`);
    }
    
    console.log('\n5. Outras moedas:');
    // EUR -> BRL
    const eurBrl = await client.convert(100, 'EUR', 'BRL');
    console.log(`   100 EUR = ${eurBrl} BRL`);
    
    // BTC -> BRL
    const btcBrl = await client.convert(1, 'BTC', 'BRL');
    console.log(`   1 BTC = ${btcBrl} BRL`);

  } catch (error) {
    console.error('❌ Erro ao executar exemplo:', error);
  }
}

// Executa o exemplo
main();
