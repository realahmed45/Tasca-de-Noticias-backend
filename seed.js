const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Menu = require('./models/Menu');

dotenv.config();

const menuItems = [
  {
    name: "Polvo à Lagareiro",
    nameEn: "Lagareiro Style Octopus",
    description: "Polvo assado no forno com azeite, alho e batatas a murro.",
    descriptionEn: "Oven-roasted octopus with olive oil, garlic, and 'punched' potatoes.",
    price: 24.50,
    category: "Sea Food",
    image: "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/7f53b472-93f5-4baa-94e9-072e647d40fd.jpg"
  },
  {
    name: "Bacalhau à Brás",
    nameEn: "Bacalhau à Brás",
    description: "Bacalhau desfiado com batata palha, cebola e ovo.",
    descriptionEn: "Shredded cod with matchstick potatoes, onions, and eggs.",
    price: 18.00,
    category: "Sea Food",
    image: "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/e38ed9c0-cd83-49d3-bab5-c34067d921a7.jpg"
  },
  {
    name: "Pizza Tasca Especial",
    nameEn: "Tasca Special Pizza",
    description: "Molho de tomate, mozarela, presunto ibérico e rucula.",
    descriptionEn: "Tomato sauce, mozzarella, Iberian ham, and arugula.",
    price: 16.50,
    category: "Pizzas",
    image: "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/8646c04c-dab0-445c-8703-505cc2c54f63.jpg"
  },
  {
    name: "Arroz de Marisco",
    nameEn: "Seafood Rice",
    description: "Arroz caldoso com variados mariscos frescos.",
    descriptionEn: "Creamy rice with various fresh seafood.",
    price: 28.00,
    category: "Sea Food",
    image: "https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/907d3b7f-7950-4a32-b409-03ebc592edfc.jpg"
  },
  {
    name: "Pizza de Gambas e Alho",
    nameEn: "Shrimp and Garlic Pizza",
    description: "Piza com camarão fresco, alho e coentros.",
    descriptionEn: "Pizza with fresh shrimp, garlic, and cilantro.",
    price: 17.50,
    category: "Pizzas",
    image: "https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/dd6f923a-c1ca-4535-84c3-10b728f83c9a.jpg"
  },
  {
    name: "Ameijoas à Bulhão Pato",
    nameEn: "Bulhão Pato Style Clams",
    description: "Amêijoas frescas com azeite, alho e coentros.",
    descriptionEn: "Fresh clams with olive oil, garlic, and cilantro.",
    price: 15.00,
    category: "Sea Food",
    image: "https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/f0f1d1ba-4193-4ddc-bb05-f78c4dd9a6e5.jpg"
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding...');
    await Menu.deleteMany({});
    await Menu.insertMany(menuItems);
    console.log('Seed successful!');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
