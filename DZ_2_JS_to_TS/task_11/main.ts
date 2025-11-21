let x: string | null | undefined | number = undefined;

// x = null;
// x = 0;
// x = "";
// x = undefined;

if (!x) {
  x = "default";
  console.log(x);
}
