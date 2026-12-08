import { Component } from "../core/Component.js";

export class ImageCard extends Component {
    constructor(props) {
        super(props);

        this.setState({ quantity: props.quantity ?? 0 });
    }

    template() {
        const { image } = this.props;

        return `
                <article>
                    <img src="${image.url}" alt="image" width="200px" height="200px">
                    <p>${image.nom}</p>
                    <p>${image.prix} CFA</p>
                    <div>
                        <button class="ajouter" data-action="ajouter">+</button>
                        <span class="quantity">0</span>
                        <button class="retirer" data-action="supprimer">-</button>
                    </div>
                </article>
            `;
    }

    bindEvents(element) {
        element.addEventListener("click", (event) => {
            const target = event.target.closest("[data-action]");

            if (target.dataset.action === "ajouter") {
                this.setState(({ quantity }) => {
                    quantity: quantity + 1;
                });
            } else if (
                target.dataset.action === "supprimer" &&
                this.state.quantity > 0
            ) {
                this.setState(({ quantity }) => {
                    quantity: quantity - 1;
                });
            }
        });

        // const [addButton, subButton] = element.querySelectorAll("[data-action]");

        // addButton.addEventListener('click', () => {
        //     this.setState( ({quantity}) => { quantity: quantity + 1 } )
        // });

        // subButton.addEventListener('click', () => {
        //     if (this.state.quantity > 0) {
        //         this.setState( ({quantity}) => { quantity: quantity - 1 } )
        //     }
        // });
    }
}
