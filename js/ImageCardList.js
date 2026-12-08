import { ImageCard } from "./ImageCard.js";
import { Component } from "./core/Component.js";

export class ImageCardListe extends Component {
    constructor(props) {
        super(props);
        this.stats = {};
        for (const p of pictures) {
            this.props.push(
                new ImageCard(p.id, p.nom, p.url, p.prix, p.categorie),
            );
        }

        // this.CardListes = pictures.map(p => new ImageCard(p.id, p.nom, p.url, p.prix, p.categorie))

    }

trouverId(id) {
    for (const p of this.CardListes) {
        if (String(p.id) === String(id))
        return p
        
    }

}

    template() {
        let rendu = "";
        for (const pp of this.CardListes) {
            rendu += pp.render();
        }
        return rendu;

        // let CardListe = pictures
        //     .map((p) => {
        //         return new ImageCard(p.id, p.nom, p.url, p.prix, p.categorie).render();
        //     })
        //     .join("");
        // return CardListe;
    }
}
