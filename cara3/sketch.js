function setup() {
  createCanvas(600, 600);//crea un area de dibuix de 600 pixels quadrats, 600 pixels d'ample i 600 pixels d'alçada, canvas és àrea de dibuix, setup ès la configuració o caracteristiques del nostre codi
}

function draw() {//draw significa dibuixar
  //mouseX=300;mouseY=300

  //el fondo cambia de color cuando mueves el mouse
  background(mouseX/2, mouseY/2, 200);

  let canvipetit = sin(frameCount*0.05)*8;;//genera número de 20 a -20 sense parar i ordenats
  let canvimitja= cos(frameCount*0.05)*15//genera número de 15 a -15 sense parar i ordenats
  let canvigran= cos(frameCount*0.05)*20//genera número des de 8 a -8 sense parar i ordenats
  let canvimoltgran= cos(frameCount*0.05)*127//genera número des de 8 a -8 sense parar i ordenats

  print("Canvi petit: "+canvipetit);
  print("Canvi mitja: "+canvimitja);
  print("Canvi gran: "+canvigran);
  print("Canvi molt gran: "+canvimoltgran);

  strokeWeight(2);

  //tota la cara es mou junta
  push();
  translate(mouseX, mouseY);

  fill(mouseX/2+canvipetit, mouseY/2+canvimoltgran, 143+canvipetit);//el color de la cara canvia quan mous el mouse

  ellipse(0,0,230,250);//Es la cara sencera. El primer número significa la psició X (horizontal) del centre de la el·lipse. El segon número significa la posició Y (vertical) del centre de la el·lipse. El tercer número significa l'amplada de l'el·lipse en pixels i el quart l'amplada de la el·lipse. Sempre els números son pixels contats des de la cantonada superior esquerra, és a dir el punt 0,0 es troba diferent que a matemàtiques (cantonada inferior esquerre)

  fill(255,255,51)
  ellipse(-50,-50,50,50);//és l'ull dret perqué és 350 de X al centre
  ellipse(50,-50,50,50);//és l'ull esquerre perqé és 250 pixels de X del centre

  fill(350,51,51);//és el color de la boca i és vermellos perqè te molta quantitat de vermell
  arc(0,50,100,80,0,PI);//boca

  noFill();// no ompis de color la cella
  strokeWeight(4);
  arc(-50,-70,80,35,PI,0);//cella esquerra
  strokeWeight(4);
  line(25,-85,75,-75);//cella dreta: els dos primers números són la X

  pop();
}
