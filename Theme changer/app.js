let light = document.getElementById('light');
let dark = document.getElementById('dark');
let body = document.querySelector('body');

dark.style.display = 'none';

light.addEventListener('click',()=>{
            
           body.style.backgroundColor = 'white';
           body.style.color = 'black';  

           light.style.display = 'none';
           dark.style.display = 'inline';
           
})

dark.addEventListener('click',()=>{
          body.style.backgroundColor = 'black';
          body.style.color = 'white';   
          
          dark.style.display = 'none';
          light.style.display = 'inline';
          
})