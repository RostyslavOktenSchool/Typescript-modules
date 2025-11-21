type DeepCopyable =
  | string
  | number
  | boolean
  | null
  | undefined
  | Function
  | DeepCopyable[]
  | { [key: string]: DeepCopyable };

function deepCopy<T extends DeepCopyable>(obj: T): T {
  if (obj === null) return obj;
  if (typeof obj === "undefined") return obj;
  if (typeof obj === "number" && Number.isNaN(obj)) return NaN as T;
  if (typeof obj !== "object" && typeof obj !== "function") return obj;

  if (typeof obj === "function") {
    return obj;
  }

  const copy: any = Array.isArray(obj) ? [] : {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      copy[key] = deepCopy((obj as any)[key]);
    }
  }

  return copy;
}

const original = {
  name: "Rostyslav",
  age: NaN,
  greet: function () {
    console.log("Hello!");
  },
  nested: {
    value: null,
    list: [1, undefined, { deep: "yes" }],
  },
};

const clone = deepCopy(original);
console.log(clone);
clone.greet();
