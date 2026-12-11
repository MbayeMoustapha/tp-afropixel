import { ImageCard } from "./ImageCard.js";
import { Component } from "../core/Component.js";

export class ImageCardListe extends Component {
    constructor(props) {
        super(props);
        this.items = new Map();
    }

    template() {
        return `
                <section class="image-list" aria-label="Catalogue">
                <div class="image-list-grid" data-slot="items"></div>
                </section>
            `;
    }

    mountChildren(element) {
        const slot = element.querySelector('[data-slot="items"]');
        const images = this.props;

        //  MOnter les enfants

        for (const image of images) {
            const props = { image };

            let item = this.items.props;

            if (item) {
                item.props = props;
            } else {
                item = new ImageCard(props);
                this.items.set(image.id, item);
            }
            this.mountChild(item, slot);
        }

        // 1. Démonter les enfants dont l'image n'est plus dans la liste
        const ids = new Set(images.map((image) => image.id));
        for (const [id, item] of this.items) {
            if (!ids.has(id)) {
                this.unmountChild(item);
                this.items.delete(id);
            }
        }
    }
}
