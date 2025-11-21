interface CurrencyRate {
  currency: string;
  value: number;
}

const exchange = (
  sumUAH: number,
  currencyValues: CurrencyRate[],
  exchangeCurrency: string
): number | string => {
  const rate = currencyValues.find(item => item.currency === exchangeCurrency);
  if (!rate) {
    return 'Валюта не знайдена';
  }
  const result = sumUAH / rate.value;
  return result;
};

console.log(exchange(10000, [
  { currency: 'USD', value: 46 },
  { currency: 'EUR', value: 49 }
], 'USD'));
