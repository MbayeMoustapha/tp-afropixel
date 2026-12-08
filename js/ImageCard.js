import { Component } from "./core/Component.js";

export class ImageCard extends Component {
    constructor(props) {
        super(props);
        this.stats = { quantite: props.initial ?? 0 };
    }

    template() {
        return `
                <article>
                    <img src="${this.url}" alt="image" width="200px" height="200px">
                    <p>${this.nom}</p>
                    <p>${this.prix} CFA</p>
                    <div>
                        <button class="ajouter" data-ajouter="${this.id}">+</button>
                        <span class="quantite" id="qte-${this.id}">0</span>
                        <button class="retirer" data-retirer="${this.id}">-</button>
                    </div>
                </article>
            `;
    }

    bindEvents(element) {

        evenement = element.querySelector(".article");

        evenement.addEventListener("click", (e) => {
            if (e.target.classList.contains("ajouter")) {
                const id = e.target.dataset.ajouter;
                this.stats.quantite++;
            }

            if (e.target.classList.contains("retirer")) {
                const id = e.target.dataset.retirer;
                if (this.stats.quantite > 0) this.stats.quantite--;
            }
        });
    }
}
