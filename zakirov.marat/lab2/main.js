function rgbToHex(rgb) {
  return (
    '#' +
    rgb
      .match(/\d+/g)
      .map((x) => Number(x).toString(16).padStart(2, '0'))
      .join('')
  );
}

const rgb = process.argv[2];
console.log(rgbToHex(rgb));
