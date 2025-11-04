 console.log("js load");

  document.addEventListener("DOMContentLoaded", function () {
    
    let enterBtn = document.getElementById("enterBtn"); 
    let arrivalInput = document.getElementById("arrival");

    
    enterBtn.addEventListener("click", function () {

      console.clear(); 
      let arrivalValue = arrivalInput.value; 
      console.log("Selected date:", arrivalValue);

      if (!arrivalValue) {
      console.warn("No date selected!");
      return;
      }

        
        let parts = arrivalValue.split("-"); 
        let year = Number(parts[0]);
        let month = Number(parts[1]);
        let day = Number(parts[2]);

        console.log("Year:", year);
        console.log("Month:", month);
        console.log("Day:", day);

        let y = Number(parts[0]);
        let m =  Number(parts[1]);
        let d = Number(parts[2]);

        const y0 = y - Math.floor((14 - m) / 12);
        const x = y0 + Math.floor(y0 / 4) - Math.floor(y0 / 100) + Math.floor(y0 / 400);
        const m0 = m + 12 * Math.floor((14 - m) / 12) - 2;
        const d0 = Math.floor((d + x + Math.floor((31 * m0) / 12)) % 7);

        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const dayName = days[d0];

        console.log("Selected date:", `${y}-${m}-${d}`);
        console.log("Day of the week is:", dayName);

        alert(
        `Selected date: ${year}-${month}-${day}\n` +
        `Year: ${year}\nMonth: ${month}\nDay: ${day}\n` +
        `Day of the week: ${dayName}`
        );
        

    });
  });


  