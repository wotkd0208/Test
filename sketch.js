function setup() {
  createCanvas(1024, 1024);
}

function draw() {
  background(255);  // Draw a white background 
  // Multiple versions of Zoog are displayed by using a for loop
  for (var x = 0; x < width; x+= 195) {
    drawZoog(x, 0);
  }
}

function pixel(px, py, r, g, b) {
  fill(r, g, b);
  rect(px, py, 16, 16);
}

function drawZoog(x, y) {
  rectMode(CORNER);

  // row1
  pixel(x + 81, y + 17, 78, 77, 75);
  pixel(x + 97, y + 17, 78, 77, 75);

  // row2
  pixel(x + 81, y + 33, 196, 147, 122);
  pixel(x + 97, y + 33, 196, 147, 122);

  // row3
  pixel(x + 65, y + 49, 0, 0, 0);
  pixel(x + 81, y + 49, 170, 172, 172);
  pixel(x + 97, y + 49, 170, 172, 172);

  // row4
  pixel(x + 49, y + 65, 124, 124, 124);
  pixel(x + 65, y + 65, 170, 172, 172);
  pixel(x + 81, y + 65, 170, 172, 172);
  pixel(x + 97, y + 65, 124, 124, 124);
  pixel(x + 113, y + 65, 124, 124, 124);

  // row5
  pixel(x + 33, y + 81, 0, 0, 0);
  pixel(x + 49, y + 81, 170, 172, 172);
  pixel(x + 65, y + 81, 170, 172, 172);
  pixel(x + 81, y + 81, 124, 124, 124);
  pixel(x + 97, y + 81, 124, 124, 124);
  pixel(x + 113, y + 81, 124, 124, 124);

  // row6
  pixel(x + 33, y + 97, 0, 0, 0);
  pixel(x + 49, y + 97, 124, 124, 124);
  pixel(x + 65, y + 97, 170, 172, 172);
  pixel(x + 81, y + 97, 170, 172, 172);
  pixel(x + 97, y + 97, 124, 124, 124);
  pixel(x + 113, y + 97, 124, 124, 124);
  pixel(x + 129, y + 97, 124, 124, 124);

  // row7
  pixel(x + 33, y + 113, 0, 0, 0);
  pixel(x + 49, y + 113, 0, 0, 0);
  pixel(x + 65, y + 113, 0, 0, 0);
  pixel(x + 81, y + 113, 170, 172, 172);
  pixel(x + 97, y + 113, 196, 147, 122);
  pixel(x + 113, y + 113, 124, 124, 124);
  pixel(x + 129, y + 113, 124, 124, 124);
  pixel(x + 145, y + 113, 124, 124, 124);

  // row8
  pixel(x + 33, y + 129, 0, 0, 0);
  pixel(x + 49, y + 129, 45, 52, 61);
  pixel(x + 65, y + 129, 0, 0, 0);
  pixel(x + 81, y + 129, 24, 42, 68);
  pixel(x + 97, y + 129, 45, 77, 132);
  pixel(x + 113, y + 129, 45, 77, 132);
  pixel(x + 129, y + 129, 45, 77, 132);
  pixel(x + 145, y + 129, 24, 42, 68);
  pixel(x + 161, y + 129, 24, 42, 68);
  pixel(x + 177, y + 129, 24, 42, 68);

  // row9
  pixel(x + 33, y + 145, 0, 0, 0);
  pixel(x + 49, y + 145, 45, 52, 61);
  pixel(x + 65, y + 145, 0, 0, 0);
  pixel(x + 81, y + 145, 45, 52, 61);
  pixel(x + 97, y + 145, 45, 52, 61);
  pixel(x + 113, y + 145, 45, 77, 132);
  pixel(x + 129, y + 145, 45, 77, 132);
  pixel(x + 145, y + 145, 45, 77, 132);
  pixel(x + 161, y + 145, 24, 42, 68);
  pixel(x + 177, y + 145, 24, 42, 68);

  // row10
  pixel(x + 49, y + 161, 0, 0, 0);
  pixel(x + 65, y + 161, 0, 0, 0);
  pixel(x + 81, y + 161, 0, 0, 0);
  pixel(x + 97, y + 161, 0, 0, 0);
  pixel(x + 113, y + 161, 0, 0, 0);
  pixel(x + 129, y + 161, 45, 77, 132);
  pixel(x + 145, y + 161, 45, 77, 132);
  pixel(x + 161, y + 161, 24, 42, 68);
  pixel(x + 177, y + 161, 24, 42, 68);
  pixel(x + 193, y + 161, 24, 42, 68);

  // row11
  pixel(x + 97, y + 178, 0, 0, 0);
  pixel(x + 129, y + 178, 45, 77, 132);
  pixel(x + 145, y + 178, 45, 77, 132);
  pixel(x + 177, y + 178, 24, 42, 68);
  pixel(x + 193, y + 178, 24, 42, 68);

  // row12
  pixel(x + 65, y + 194, 0, 0, 0);
  pixel(x + 81, y + 194, 0, 0, 0);
  pixel(x + 97, y + 194, 0, 0, 0);
  pixel(x + 113, y + 194, 0, 0, 0);
  pixel(x + 129, y + 194, 45, 77, 132);
  pixel(x + 145, y + 194, 45, 77, 132);
  pixel(x + 177, y + 194, 24, 42, 68);
  pixel(x + 193, y + 194, 24, 42, 68);
  pixel(x + 209, y + 194, 24, 42, 68);

  // row13
  pixel(x + 49, y + 210, 0, 0, 0);
  pixel(x + 97, y + 210, 0, 0, 0);
  pixel(x + 129, y + 210, 45, 77, 132);
  pixel(x + 145, y + 210, 45, 77, 132);
  pixel(x + 193, y + 210, 24, 42, 68);
  pixel(x + 209, y + 210, 24, 42, 68);

  // row14
  pixel(x + 81, y + 226, 0, 0, 0);
  pixel(x + 129, y + 226, 196, 147, 122);
  pixel(x + 145, y + 226, 196, 147, 122);
  pixel(x + 193, y + 226, 149, 111, 89);
  pixel(x + 209, y + 226, 149, 111, 89);
  pixel(x + 225, y + 226, 149, 111, 89);
}