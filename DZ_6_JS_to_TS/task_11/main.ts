type Suit = "spade" | "diamond" | "heart" | "clubs";
type Value = "6" | "7" | "8" | "9" | "10" | "jack" | "queen" | "king" | "ace";
type Color = "red" | "black";


interface Card {
  cardSuit: Suit;
  value: Value;
  color: Color;
}


interface GroupedBySuit {
  spades: Card[];
  diamonds: Card[];
  hearts: Card[];
  clubs: Card[];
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


const groupedBySuit: GroupedBySuit = deck.reduce<GroupedBySuit>((acc, card) => {
  if (card.cardSuit === "spade") {
    acc.spades.push(card);
  } else if (card.cardSuit === "diamond") {
    acc.diamonds.push(card);
  } else if (card.cardSuit === "heart") {
    acc.hearts.push(card);
  } else if (card.cardSuit === "clubs") {
    acc.clubs.push(card);
  }
  return acc;
}, {
  spades: [],
  diamonds: [],
  hearts: [],
  clubs: []
});

console.log(groupedBySuit);