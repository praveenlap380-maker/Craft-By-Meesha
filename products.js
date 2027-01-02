// EDIT YOUR PRODUCTS HERE. Save this file and refresh your website.
// price: null means "Ask for price"; replace null with a number to enable ordering.
// front/back and mask are optional. All image paths are relative to index.html.
// The existing store's five prices and size options are retained.
window.STORE = {
  brand: 'Craft By Meesha',
  whatsapp: '94758798907',
  instagram: 'https://www.instagram.com/craftbymeesha',
  facebook: 'https://www.facebook.com/share/1EproUWwqC/',
  tiktok: 'https://www.tiktok.com/@meesha0518',
  featuredId: 'royal-ruby',
  sizes: ['XS','S','M','L','XL'],
  products: [
    {id:'blue-milkmaid',name:'Blue Milkmaid',price:null,category:'Midi',new:true,
      image:'images/milkmaid-frock-front-cutout.png',back:'images/milkmaid-frock-back-cutout.png',mask:'images/milkmaid-frock-front-garment-mask.png',
      description:'Soft blue, gathered neckline and a flowing skirt.'},
    {id:'stripe-summer',name:'Stripe Summer Frock',price:2300,category:'Midi',new:true,image:'images/stripe-summer-frock.jpg',description:'A breezy striped frock for everyday moments.'},
    {id:'royal-ruby',name:'Royal Ruby Frock',price:2100,category:'Midi',image:'royal-ruby-3d.png',cutout:true,tryOn:true,originalImage:'images/royal-ruby-frock.jpg',description:'Rich ruby colour with lovely puff sleeves. Garment-only 3D-look illustration.'},
    {id:'scarlet-grace',name:'Scarlet Grace',price:2350,category:'Mini',new:true,image:'images/scarlet-grace.jpg',description:'A playful scarlet dress with a clean silhouette.'},
    {id:'blush-princess',name:'Blush Princess Frock',price:2300,category:'Midi',image:'images/blush-princess-frock.jpg',description:'A romantic off-shoulder design.'},
    {id:'milkmaid',name:'Milkmaid',price:2100,category:'Midi',image:'images/milkmaid-frock.jpg',description:'A rich red milkmaid-style frock.'},
    {id:'olive-princess',name:'Olive Princess Frock',price:null,category:'Midi',image:'images/olive-princess-frock-front-cutout.png',back:'images/olive-princess-frock-back-cutout.png',mask:'images/olive-princess-frock-front-garment-mask.png',description:'An olive colourway with an elegant lace-up back.'},
    {id:'long-sleeve',name:'Ruby Long Sleeve Frock',price:null,category:'Midi',image:'images/long-sleeves-frock-front-cutout.png',back:'images/long-sleeves-frock-back-cutout.png',mask:'images/long-sleeves-frock-front-garment-mask.png',description:'A graceful deep-red dress with long sleeves.'}
  ]
};
