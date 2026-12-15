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
                <li><a class="link" href="../Brideshead.html">Brideshead Revisited</a></li>
                <li><a class="link" href="../Pentiment.html">Pentiment</a></li>
                <li><a class="link" href="/Durer.html">Dürer</a></li>
                <li><a class="link" href="/SpoonRiver.html">Spoon River</a></li>
               <li><a class="link" href="/MyWork.html">My Work</a></li>
            </ul> 
        </nav>
        <h1>Candle-Lit Scene | Spoon River Anthology Annotated</h1>
        <p>Change is a constant and so I am constantly changing!</p>
    </header>
    `;
  }
}

customElements.define('header-component', Header);