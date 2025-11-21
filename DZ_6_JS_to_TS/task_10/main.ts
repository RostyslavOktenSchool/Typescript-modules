type Suit = "spade" | "diamond" | "heart" | "clubs";
type Value = "6" | "7" | "8" | "9" | "10" | "jack" | "queen" | "king" | "ace";
type Color = "red" | "black";

interface Card {
  cardSuit: Suit;
  value: Value;
  color: Color;
}

const suits: Suit[] = ["spade", "diamond", "heart", "clubs"];
const values: Value[] = ["6", "7", "8", "9", "10", "jack", "queen", "king", "ace"];

const deck: Card[] = [];

for (const suit of suits) {
  for (const value of values) {
    const color: Color = (suit === "spade" || suit === "clubs") ? "black" : "red";
    deck.push({ cardSuit: suit, value, color });
  }
}

const spadeAce = deck.find(card => card.cardSuit === "spade" && card.value === "ace");
console.log("Піковий туз:", spadeAce);

const sixes = deck.filter(card => card.value === "6");
console.log("Всі шістки:", sixes);

const redCards = deck.filter(card => card.color === "red");
console.log("Червоні карти:", redCards);

const diamonds = deck.filter(card => card.cardSuit === "diamond");
console.log("Бубни:", diamonds);

const highValues: Value[] = ["9", "10", "jack", "queen", "king", "ace"];
const highClubs = deck.filter(card => card.cardSuit === "clubs" && highValues.includes(card.value));
console.log("Трефи від 9 і більше:", highClubs);

console.table(sixes);
console.table(redCards);
