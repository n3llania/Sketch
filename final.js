let paletteColors = [];
let rez = 0.003; 
let cellSize = 8; // Smaller = finer detail, Larger = faster performance
let skipNum = 5; 

// Your 5-color HSB palette embedded directly as [Hue, Saturation, Brightness]
const PALETTE_DATA = [[47,62,100,],
 [47,93,100],
 [41,93,69],
 [41,93,100],
  [50,52,100]
];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  canvas.style('z-index', '-1');
  
  pixelDensity(1); // Keeps animation smooth on Retina/4K screens
  colorMode(HSB);
  noStroke();

  // Pre-build the 5 p5.Color objects once at startup
  for (let i = 0; i < PALETTE_DATA.length; i++) {
    let [h, s, b] = PALETTE_DATA[i];
    paletteColors.push(color(h, s, b));
  }
}

function draw() {
  background(0, 0, 100); // Pure white in HSB mode
  let timeOffset = millis() * 0.00007;

  for (let x = 0; x < width; x += cellSize) {
    for (let y = 0; y < height; y += cellSize) {
      
      let n = noise(x * rez, y * rez, timeOffset) + 0.033;
      n = map(n, 0.3, 0.7, 0, 1);
      
      if (n < 0) n++;
      if (n > 1) n--;
      
      let colNum = n * 5;
      let colNum2 = fract(colNum / 10) * 10;
      
      if (colNum2 > 10) colNum2 -= 20;
      if (colNum2 > 5) colNum2 -= 5;
      
      let check = floor(colNum2 * skipNum);
      
      // Skip drawing white cells since background is already white
      if (check % 2 === 0) {
        continue;
      }

      let col = constrain(floor(colNum2), 0, 4);
      fill(paletteColors[col]);
      rect(x, y, cellSize, cellSize);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function keyTyped() {
  if (key == "s") {
    save("canvas.jpg");
  }
}

function keyTyped1() {
  if (key == "p") {
    saveGif('animation', 5)
  }
}
