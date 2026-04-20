//console.log("JS is running");
let apiData = []; //creates list to store the apiData
let currentPage = 1; //sets initial page number to 1
const rowsPerPage = 20; //20 rows per page

fetch("https://api.openf1.org/v1/drivers?team_name=Red%20Bull%20Racing") //fetching api...
  .then(response => response.json())
  .then(data => {
    console.log(data); 
    console.log(apiData)

    apiData = data;

    const tableBody = document.getElementById("tableBody");
    console.log(document.getElementById("tableBody"));

    renderTable();

  })
  .catch(error => console.error("Error:", error));

function renderTable(){ //renders the table based on filtering
    if(!apiData || apiData.length ===0) return;
    const tableBody = document.getElementById("tableBody");

    const filteredData= getFilteredData();
    const start = (currentPage-1)*rowsPerPage;
    const end = start + rowsPerPage;
    const pageData = filteredData.slice(start,end); //ensures no more than 20 rows are shown at a time

    tableBody.innerHTML = "";

    pageData.forEach(driver => { //for each driver in the api data, fills in all the table info
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${driver.first_name}</td>
        <td>${driver.last_name}</td>
        <td>${driver.driver_number}</td>
        <td>${driver.country_code}</td>
      `;

      tableBody.appendChild(row);
    });
    //tracks the current page that's being displayed to the user
    document.getElementById("pageInfo").textContent = 
    `Page ${currentPage}`;

}
//filters the data when the user types into the search bar
function getFilteredData(){
    const query = document.getElementById("search").value.toLowerCase().trim(); //makes sure input isn't case sensitive or affected by extra spaces
    if(!query){ //If no search, show the whole table
        return apiData;
    }
    return apiData.filter(driver =>{
        return( //Returns whatever includes the search
            driver.first_name?.toLowerCase().includes(query) ||
            driver.last_name?.toLowerCase().includes(query) ||
            driver.country_code?.toLowerCase().includes(query) 
        );
    });

}
//Used to get the max amount of pages that can be displayed given the data
function getMaxPage(){
    const filteredData = getFilteredData();
    return Math.ceil(filteredData.length/rowsPerPage);
}

document.addEventListener("DOMContentLoaded", () => { //makes sure nothing loads until ready

    document.getElementById("next").addEventListener("click", () =>{ //functionality for next button
        const maxPage = getMaxPage();

        if(currentPage < maxPage){
            currentPage++;
            renderTable();
        }
    });

    document.getElementById("prev").addEventListener("click",() =>{ //functionality for prev button
        if(currentPage>1){
            currentPage--;
            renderTable();
        }
    });

    document.getElementById("search").addEventListener("input", ()=>{
        currentPage = 1; //sets to first page when searching
        renderTable(); //re-render the table with the new filtered results

    });

    document.getElementById("first").addEventListener("click",()=>{
        currentPage = 1;
        renderTable();
    });
    document.getElementById("last").addEventListener("click",()=>{
        currentPage = getMaxPage();
        renderTable();
    });

});


