export interface CurrencyRateResults {
    code: string;
    kztPerUnit: number;
    source: 'api' | 'fallback';
}

export async function getCurrencyRate(code: string): Promise<CurrencyRateResults> {
    const cleanCode = code.trim().toUpperCase();

    try {
        const response = await fetch(`https://open.er-api.com/v6/latest/${cleanCode}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch currency rate for ${cleanCode}`);
        }
        const json = await response.json();
        const rate = json?.rates?.KZT;
        if (typeof rate !== 'number' || rate <= 0) {
           throw new Error('Курс KZT не найден в ответе');
        }

        return {
            code: cleanCode,
            kztPerUnit: Number(rate.toFixed(2)),
            source: 'api',
        };
    } catch {
      const fallbackRates: Record<string, number> = {
            'USD': 470.00,
            'EUR': 510.00,
            'RUB': 6.20,
            'CNY': 70.00,
      };
    return {
        code: cleanCode,
        kztPerUnit: fallbackRates[cleanCode] ?? 470.00,
        source: 'fallback',
    };
  }

}
        