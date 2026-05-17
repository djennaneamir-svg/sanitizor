const doctorsData = [
  {id:0, init:'SA', av:'av-t', name:'Dr. Sara Amrani', spec:'Cardiologue', loc:'Alger, Algérie', rating:4.9, reviews:312, exp:'12 ans', patients:'1 240', price:'2 500 DA', priceNum:2500, tele:false, avail:'Demain', clinic:'Clinique El Azhar', langs:['Arabe','Français','Anglais'], cats:['Cardiologue'], badges:['Vérifié']},
  {id:1, init:'KM', av:'av-b', name:'Dr. Karim Meziane', spec:'Généraliste', loc:'Oran, Algérie', rating:4.8, reviews:204, exp:'8 ans', patients:'890', price:'1 500 DA', priceNum:1500, tele:true, avail:"Aujourd'hui", clinic:'Cabinet privé', langs:['Arabe','Français'], cats:['Généraliste'], badges:['Téléconsult']},
  {id:2, init:'LB', av:'av-a', name:'Dr. Lila Bensalem', spec:'Pédiatre', loc:'Constantine, Algérie', rating:4.7, reviews:189, exp:'15 ans', patients:'2 100', price:'2 000 DA', priceNum:2000, tele:false, avail:'Lundi', clinic:'Clinique Pasteur', langs:['Arabe','Français'], cats:['Pédiatre'], badges:['Très demandé']},
  {id:3, init:'NR', av:'av-p', name:'Dr. Nadia Rahmani', spec:'Dermatologue', loc:'Paris, France', rating:4.9, reviews:421, exp:'10 ans', patients:'1 800', price:'60 €', priceNum:6000, tele:true, avail:'Demain', clinic:'Clinique Riviera', langs:['Français','Anglais','Arabe'], cats:['Dermatologue'], badges:['Téléconsult','Vérifié']},
  {id:4, init:'AH', av:'av-t', name:'Dr. Ahmed Haddad', spec:'Dentiste', loc:'Tunis, Tunisie', rating:4.6, reviews:145, exp:'10 ans', patients:'1 100', price:'80 TND', priceNum:800, avail:"Aujourd'hui", clinic:'Cabinet Dentaire', langs:['Arabe','Français'], cats:['Dentiste'], badges:['Vérifié']},
  {id:5, init:'MB', av:'av-b', name:'Dr. Marie Bonnet', spec:'Généraliste', loc:'Lyon, France', rating:4.8, reviews:287, exp:'6 ans', patients:'1 400', price:'25 €', priceNum:2500, avail:'Demain', clinic:'Cabinet Médical', langs:['Français','Anglais'], cats:['Généraliste'], badges:['Téléconsult','Vérifié']}
];

function renderStars(r) {
  const f = Math.floor(r);
  return '★'.repeat(f) + '☆'.repeat(5 - f);
}

function getBadgeClass(b) {
  if (b === 'Vérifié') return 'bdg-g';
  if (b === 'Téléconsult') return 'bdg-b';
  return 'bdg-a';
}
