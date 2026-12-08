import { ImageCard } from "./ImageCard.js";
import { Component } from "../core/Component.js";

export class ImageCardListe extends Component {
    constructor(props) {
        super(props);
        this.stats = { CardListes: [] };
        this.setState(
            (CardListes = pictures.map(
                (p) =>
                    new ImageCard(
                        p.props.id,
                        p.props.nom,
                        p.props.url,
                        p.props.prix,
                        p.props.categorie,
                    ),
            )),
        );
    }

    trouverId(id) {
        for (const p of this.stats.CardListes) {
            if (String(p.props.id) === String(id)) return p;
        }
    }

    template() {
        let rendu = "";
        for (const pp of this.stats.CardListes) {
            rendu += pp.render();
        }
        return rendu;
    }
}
