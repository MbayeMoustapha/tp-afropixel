export class Component {
    #children = new Set();

    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.element = null;
    }

    // A redefinir
    template() {
        throw new Error(`${this.constructor.name} doit definir template()`);
    }

    /** Attache les écouteurs sur l'élément racine. */
    bindEvents(element) {}
    /** Insère les sous-composants dans l'élément racine. */
    mountChildren(element) {} //v2

    // A ne pas redefinir
    /** Construit un nouvel élément DOM à partir de template(). */
    render() {
        const wrapper = document.createElement("template");
        wrapper.innerHTML = this.template().trim();

        if (wrapper.content.childElementCount !== 1) {
            throw new Error(
                `${this.constructor.name} : template() doit avoir un seul élément racine`,
            );
        }
        
        const element = wrapper.content.firstElementChild;
        this.bindEvents(element);
        this.mountChildren(element);
        this.element = element;
        return element;

        // this.element = wrapper.content.firstElementChild;
        // this.bindEvents(this.element);

        // return this.element;
    }

    // Insère le composant dans un conteneur de la page.
    mount(container) {
        container.appendChild(this.render());
    }

    // Redessine le composant a sa place actuelle de la page
    update() {
        if (!this.element) return;
        const oldElement = this.element;
        oldElement.replaceWith(this.render());
    }

    //  Modifie l'état puis redessine. Accepte un objet ou une fonction.
    setState(partial) {
        const changes =
            typeof partial === "function" ? partial(this.state) : partial;
        this.state = { ...this.state, ...changes };
        this.update();
    }

    /** Monte un enfant dans un conteneur (et le suit pour le démontage). */
    mountChild(child, container) {
        // v2
        this.#children.add(child);
        child.mount(container);
    }
    /** Retire définitivement un enfant. */
    unmountChild(child) {
        this.#children.delete(child);
        child.unmount();
    }
    // v2
    /** Retire le composant (et ses enfants) de la page. */
    unmount() {
        // v2
        this.#children.forEach((child) => child.unmount());
        this.#children.clear();
        this.element?.remove();
        this.element = null;
    }
}
