let grosor = 1;//variable que controla el grosor
let mic;//variable del micrófono
let vol = 0;//variable del volumen
let micIniciat = false;//controla si el micrófono está activado

function setup() {
  createCanvas(600, 600);//crea un area de dibuix de 600 pixels quadrats, 600 pixels d'ample i 600 pixels d'alçada, canvas és àrea de dibuix, setup ès la configuració o caracteristiques del nostre codi

  // Create an Audio input
  mic = new p5.AudioIn();

  // start the Audio Input.
  // By default, it does not .connect() (to the computer speakers)
}

function mousePressed() {
  if (micIniciat == false) {
    userStartAudio();
    mic.start();
    micIniciat = true;
  }
}

function draw() {//draw significa dibuixar
  //mouseX=300;mouseY=300
  //background(250);//fons de color gris, és de color gris perquè hi ha un nùmero entre 0 i 255 i el 0 és negra i el 255 es blanc

  let canvipetit = sin(frameCount*0.05)*8;;//genera número de 20 a -20 sense parar i ordenats
  let canvimitja= cos(frameCount*0.05)*15//genera número de 15 a -15 sense parar i ordenats
  let canvigran= cos(frameCount*0.05)*20//genera número des de 8 a -8 sense parar i ordenats
  let canvimoltgran= cos(frameCount*0.05)*127//genera número des de 8 a -8 sense parar i ordenats

  print("Canvi petit: "+canvipetit);
  print("Canvi mitja: "+canvimitja);
  print("Canvi gran: "+canvigran);
  print("Canvi molt gran: "+canvimoltgran);

  //el fondo cambia de color cuando mueves el mouse
  background(
    constrain(mouseX/600*255+canvipetit,0,255),
    constrain(mouseY/600*255+canvimitja,0,255),
    constrain(200+canvigran,0,255)
  );

  //el micrófono detecta el volumen de la voz
  if (micIniciat == true) {
    vol = mic.getLevel();
  }

  let h = map(vol, 0, 0.3, 0, 100);
  h = constrain(h, 0, 100);

  print(vol);
  print(h);

  //el grosor va aumentando
  grosor = grosor + 0.05;
  if (grosor > 10) {
    grosor = 1;
  }

  //toda la cara se mueve junta
  push();

  translate(
    mouseX + random(-3,3),
    mouseY + random(-3,3)
  );

  strokeWeight(grosor);
  stroke(random(255), random(255), random(255));

  fill(
    constrain(mouseX/600*255+canvipetit,0,255),
    constrain(mouseY/600*255+canvimoltgran,0,255),
    constrain(143+canvipetit,0,255)
  );//el color de la cara cambia cuando mueves el mouse

  ellipse(0,0,230,250);//Es la cara sencera. El primer número significa la psició X (horizontal) del centre de la el·lipse. El segon número significa la posició Y (vertical) del centre de la el·lipse. El tercer número significa l'amplada de l'el·lipse en pixels i el quart l'amplada de l'el·lipse. Sempre els números son pixels contats des de la cantonada superior esquerra, és a dir el punt 0,0 es troba diferent que a matemàtiques (cantonada inferior esquerre)

  //ojos
  fill(255,255,51)
  ellipse(-50,-50,50,50);//és l'ull dret perqué és 350 de X al centre
  ellipse(50,-50,50,50);//és l'ull esquerre perqé és 250 pixels de X del centre

  //boca que cambia de tamaño con el micrófono
  fill(350,51,51);//és el color de la boca i és vermellos perqè te molta quantitat de vermell
  arc(0,50,100+h,80+h,0,PI);//boca

  //cejas
  noFill();// no ompis de color la cella
  strokeWeight(grosor);
  stroke(random(255), random(255), random(255));
  arc(-50,-70,80,35,PI,0);//cella esquerra

  strokeWeight(grosor);
  stroke(random(255), random(255), random(255));
  line(25,-85,75,-75);//cella dreta: els dos primers números són la X

  pop();
}
