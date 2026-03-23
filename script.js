let gambar = [
    "https://picsum.photos/900/300?1",
    "https://picsum.photos/900/300?2",
    "https://picsum.photos/900/300?3"
  ];
  
  let index = 0;
  
  function slide() {
  
    index++;
  
    if (index >= gambar.length) {
      index = 0;
    }
  
    document.getElementById("slide").src = gambar[index];
  
  }
  
  setInterval(slide, 2500);