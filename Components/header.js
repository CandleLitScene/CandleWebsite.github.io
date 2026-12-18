class Header extends HTMLElement {
    constructor() {
      super();
    }

  connectedCallback() {
    this.innerHTML = `
      <header>
        <nav>
            <ul>
                <li><a class="link" href="/index.html">Homepage</a></li>
                <li><a class="link" href="/July23.html">July 23</a></li>
                <li><a class="link" href="/Reading.html">Reading</a></li>
                <li><a class="link" href="/Vanitates.html">Vanitates</a></li>
                </ul> 
        </nav>
        <p id="randomText"></p>
        <script src="/Components/texts.js" type="text/javascript"></script>
        <h1>Candle-Lit Scene | Homepage</h1>
        <p>Change is a constant and so I am constantly changing!</p>
    </header>
    `;
  }
}

customElements.define('header-component', Header);