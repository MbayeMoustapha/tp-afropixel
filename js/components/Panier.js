import { Component } from "../core/Component.js";

export class Panier extends Component {
    constructor(props) {
        super(props);
        this.stats = {};
        this.imageCard = imageCard;
    }

    articles() {
        return this.imageCard.filter((p) => p.quantites > 0);
    }

    total() {
        return this.articles().reduce(
            (somme, p) => somme + p.props.prix * p.quantites,
            0,
        );
    }

    template() {
        const lignes = this.articles()
            .map(
                (p) => `
                <article>
                    <img src="${p.props.url}" alt="${p.props.nom}" width="60px" height="60px">
                    <span>${p.props.nom}</span>
                    <span>${p.quantites} x ${p.props.prix} CFA</span>
                    <span>${p.quantites * p.props.prix} CFA</span>
                </article>`,
            )
            .join("");

        if (!lignes) return "<p>Panier vide</p>";
        return `${lignes}<p><strong>Total : ${this.total()} CFA</strong></p>`;
    }
}
