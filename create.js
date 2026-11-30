let beer;
let paletteColors = [];
let rez = 0.003; 
let cellSize = 8;
let skipNum = 5; 

fetch("beer.json").then(response => response.json())
    .then(json => {
       beer = json
       syncSliderReadouts();
    })

var PALETTE_DATA = [[47,62,100,],
  [47,93,100],
  [41,93,69],
  [41,93,100],
  [50,52,100]
];

function beerFilter(event) {
  const base = document.getElementById("base").value;
  const ibu = document.getElementById("ibu");
  const temp = document.getElementById("temp")
  const abv = document.getElementById("abv")

  for(let i = 0; i < beer.length; i++) {
    if (beer[i].base == base) {
      if (event.currentTarget.id == "base"){
        document.getElementById("yeast").textContent = beer[i].yeast
        document.getElementById("body").textContent = beer[i].body
        document.getElementById("ibu").min = beer[i].ibuMin;
        document.getElementById("ibu").max = beer[i].ibuMax;
        document.getElementById("ibu").value = beer[i].ibuValue;
        document.getElementById("abv").min = beer[i].abvMin;
        document.getElementById("abv").max = beer[i].abvMax;
        document.getElementById("abv").value = beer[i].abvValue;

        if (beer[i].yeast == "Ale") {
          document.getElementById("temp").min = 60;
          document.getElementById("temp").max = 72;
          document.getElementById("temp").value = 65;
        } else {
          document.getElementById("temp").min = 48;
          document.getElementById("temp").max = 55;
          document.getElementById("temp").value = 50;
        }

      }
      document.getElementById("ibuValue").textContent = ibu.value;      
      document.getElementById("tempValue").textContent = temp.value;      
      document.getElementById("abvValue").textContent = abv.value;      

      

      for (let j = 0; j < paletteColors.length; j++) {
        let [h, s, b] = beer[i].color;
        if (j == 1) {
          b = 50 + (90-50) * ((ibu.value - ibu.min) / (ibu.max - ibu.min));
        }
        if (j == 2) {
          b = 40 + (40-20) * ((abv.value - abv.min) / (abv.max - abv.min));
          s = 70 + (100-70) * ((abv.value - abv.min) / (abv.max - abv.min));
        }
        if (j == 3){
          h = 40 + (48-30) * ((temp.value - temp.min) / (temp.max - temp.min));
        }
        if (j == 4){
          if (beer[i].body == light) {
            s = 37
          } else if (beer[i].body == medium){
            s = 57
          } else if (beer[i].body == rich){
            s = 73
          }
        }

        paletteColors[j] = (color(h, s, b));
      }

    }
  }
}
const sliders = document.querySelectorAll('.slide');

function updateSliderFill(slider) {
  const min = Number(slider.min) || 0;
  const max = Number(slider.max) || 100;
  const val = Number(slider.value) || 0;
  const percentage = ((val - min) / (max - min)) * 100;

  slider.style.background = `linear-gradient(to right, var(--yellow) ${percentage}%, white ${percentage}%)`;
}

sliders.forEach(slider => {
  // Set the initial yellow fill on page load
  updateSliderFill(slider);

  // Update the fill as the user drags the slider
  slider.addEventListener('input', () => updateSliderFill(slider));
});

document.getElementById("abvValue").addEventListener("input",beerFilter)
document.getElementById("tempValue").addEventListener("input",beerFilter)
document.getElementById("ibuValue").addEventListener("input",beerFilter)
document.getElementById("base").addEventListener("input",beerFilter)
document.getElementById("ibu").addEventListener("input",beerFilter)
document.getElementById("yeast").addEventListener("input",beerFilter)
document.getElementById("temp").addEventListener("input",beerFilter)
document.getElementById("abv").addEventListener("input",beerFilter)


function setup() {
  let canvas = createCanvas(800, 1100);
  canvas.parent('sketchHolder')
//   canvas.position(0, 0);
//   canvas.style('z-index', '-1');
  pixelDensity(1); // Keeps animation smooth on Retina/4K screens
  colorMode(HSB);
  noStroke();

  // Pre-build the 5 p5.Color objects once at startup
  for (let i = 0; i < PALETTE_DATA.length; i++) {
    let [h, s, b] = PALETTE_DATA[i];
    paletteColors.push(color(h, s, b));
  }

  const btn = document.getElementById('download-btn');
  btn.addEventListener('click', () => {
    saveCanvas('my-sketch', 'png');
  })
}

function draw() {
  background(0, 0, 100);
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

