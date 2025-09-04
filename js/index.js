let services = [
    {
      name: "Web Development",
      price: 1500,
      discount: 50,
      imageUrl: "img/pexels-mareklevak-2265482.jpg"
    },

    {
      name: "Ui design",
      price: 1000,
      discount: 50,
      imageUrl: "img/pexels-mizunokozuki-13432289.jpg"
    },

    {
      name: "SEO",
      price: 800,
      discount: 50,
      imageUrl: "img/pexels-mizunokozuki-13432289.jpg"
    }
  ]


  let container = document.getElementById('cardscontainer');

services.forEach(service => {
  container.innerHTML += `
    <div class="col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src="${service.imageUrl}" class="card-img-top" alt="">
        <div>
          <h5>${service.name}</h5>
          <p> ${service.price}</p>
          <p> ${service.discount}</p>
        </div>
      </div>
    </div>
  `;
});


let colors = ["black", "white", "blue", "green"]
colors.includes("yellow")


let student = {
  name: "james",
  age: 24,
  grade: 20,

  updatename: function(){
    student.name = "Ben"
}}
student(updatename)




let numbers = [5, 6, 8, 9]
let sum = numbers[1] + numbers[2] + numbers[3]
console.log(sum)