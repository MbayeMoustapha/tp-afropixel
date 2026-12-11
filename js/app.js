// import { ImageCard } from "./components/ImageCard.js";
import { ImageCardListe} from "./components/ImageCardList.js";
import pictures from "./data/pictures.json" with { type: "json" };

const root = document.body;

// const imageCard = new ImageCard({
//     image: {
//         nom: "Femme noire",
//         prix: 27000,
//         url: "images/blackness.jpg",
//         initial : 4
//     },
// });


const imageCardListe = new ImageCardListe(pictures)

imageCardListe.mount(root);
