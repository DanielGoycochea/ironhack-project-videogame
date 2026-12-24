
addEventListener('keydown', function(e){
  if (["w","W","s","S","a","A","d","D","g","G","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)) {
    e.preventDefault();
  }

  if (e.key==="w" || e.key==="W"){
     player.moveUp()
  
   }else if (e.key==="s" || e.key==="S"){
    player. moveDown()
   }

    else if(e.key==="a" || e.key==="A"){
      player.moveLeft()
    }
    else if(e.key==="d" || e.key==="D"){
      player.moveRight()
    }
    else if(e.key==="g" || e.key==="G"){
      generateBalas();
    }

    
    if (e.key==="ArrowUp"){
      player2.moveUp()
   
    }else if (e.key==="ArrowDown"){
     player2. moveDown()
    }
 
     else if(e.key==="ArrowLeft"){
       player2.moveLeft()
     }
     else if(e.key==="ArrowRight"){
       player2.moveRight()
     }
      
     else if(e.key===" "){
       generateBalasIzq();
     }
 
    

})