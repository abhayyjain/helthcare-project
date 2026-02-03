const articles=[
  {
    title:"10 Daily Habits for a Healthy Heart",
    category:"Fitness",
    desc:"Simple cardiologist-approved habits for long-term heart health.",
    img:"https://images.unsplash.com/photo-1576765607924-b8b6b2f0c1d5",
    time:"5 min read"
  },
  {
    title:"Understanding Depression & Anxiety",
    category:"Mental Health",
    desc:"Early signs, symptoms and expert treatment advice.",
    img:"https://images.unsplash.com/photo-1526256262350-7da7584cf5eb",
    time:"7 min read"
  },
  {
    title:"Nutrition During Pregnancy",
    category:"Women's Health",
    desc:"Essential nutrients for mother & baby's growth.",
    img:"https://images.unsplash.com/photo-1544025162-d76694265947",
    time:"6 min read"
  },
  {
    title:"Prevent Diabetes Naturally",
    category:"Diseases",
    desc:"Lifestyle tips to control sugar without medicines.",
    img:"https://images.unsplash.com/photo-1580281657521-7d0c1f2b9f45",
    time:"4 min read"
  }
];

const grid=document.getElementById("articlesGrid");
const search=document.getElementById("searchInput");
const buttons=document.querySelectorAll(".categories button");

function render(list){
  grid.innerHTML="";
  list.forEach((a,i)=>{
    const card=document.createElement("div");
    card.className="article-card";
    card.style.animationDelay=`${i*0.1}s`;
    card.innerHTML=`
      <span class="badge">${a.time}</span>
      <img src="${a.img}">
      <div class="article-content">
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
        <a class="read-btn" href="#">Read Article</a>
      </div>
    `;
    grid.appendChild(card);
  });
}
render(articles);

/* CATEGORY FILTER */
buttons.forEach(btn=>{
  btn.onclick=()=>{
    buttons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const cat=btn.textContent;
    if(cat==="All") render(articles);
    else render(articles.filter(a=>a.category===cat));
  };
});

/* SEARCH */
search.addEventListener("input",()=>{
  const v=search.value.toLowerCase();
  render(articles.filter(a=>a.title.toLowerCase().includes(v)));
});