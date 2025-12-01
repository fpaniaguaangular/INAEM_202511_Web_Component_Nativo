class MoviePoster extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode : "open"});
    }
    connectedCallback() {
        const titulo = this.getAttribute("titulo");
        const urlCaratula = this.getAttribute("caratula");
        const ancho = this.getAttribute("ancho");
        const alto = this.getAttribute("alto");
        this.shadowRoot.innerHTML=`
        <h1>${titulo}</h1>
        <img src=${urlCaratula} width=${ancho} height=${alto}>
        `
    }
}
customElements.define('movie-poster', MoviePoster);