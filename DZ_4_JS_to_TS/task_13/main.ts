interface Currency {
  currency: string;
  value: number;
}

function exchange(
  sumUAH: number,
  currencyValues: Currency[],
  exchangeCurrency: string
): number | null {
  for (let i = 0; i < currencyValues.length; i++) {
    if (currencyValues[i].currency === exchangeCurrency) {
      const rate: number = currencyValues[i].value;
      return sumUAH / rate;
    }
  }

  return null;
}
const result: number | null = exchange(
  30000,
  [
    { currency: "USD", value: 41 },
    { currency: "EUR", value: 49 }
  ],
  "USD"
);

console.log(result);

