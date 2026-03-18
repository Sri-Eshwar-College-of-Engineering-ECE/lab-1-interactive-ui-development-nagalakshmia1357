const container = document.getElementById("container");

function generateUsers(){

const names=[
"Arun Kumar",
"Priya Sharma",
"Rahul Singh",
"Anjali Verma",
"Karthik Raj",
"Meena Devi",
"Vikram Patel",
"Sneha Reddy"
];

const cities=[
"Chennai",
"Bangalore",
"Delhi",
"Hyderabad",
"Mumbai",
"Pune",
"Kolkata",
"Coimbatore"
];

const companies=[
"TCS",
"Infosys",
"Wipro",
"HCL",
"Zoho",
"Tech Mahindra",
"Cognizant",
"Capgemini"
];

let users=[];

for(let i=0;i<6;i++){

let user={
name:names[Math.floor(Math.random()*names.length)],
email:"user"+Math.floor(Math.random()*1000)+"@mail.com",
city:cities[Math.floor(Math.random()*cities.length)],
company:companies[Math.floor(Math.random()*companies.length)]
};

users.push(user);

}

return users;

}

function loadData(){

container.innerHTML="Loading...";

setTimeout(()=>{

const data=generateUsers();

container.innerHTML="";

data.forEach(user=>{

const card=document.createElement("div");
card.className="card";

card.innerHTML=`
<h3>${user.name}</h3>
<p><b>Email:</b> ${user.email}</p>
<p><b>City:</b> ${user.city}</p>
<p><b>Company:</b> ${user.company}</p>
`;

container.appendChild(card);

});

},1000);

}

loadData();