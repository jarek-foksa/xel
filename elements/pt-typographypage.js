
/**
 * @copyright 2016-2025 Jarosław Foksa
 * @license MIT (check LICENSE.md for details)
 */

import PTPage from "./pt-page.js";

export default class PTTypographyPageElement extends PTPage {
  async connectedCallback() {
    super.connectedCallback();
    await this.#update();
    this._onReady();
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  async #update() {
    if (this._shadowRoot.childElementCount === 0) {
      let viewHTML = await (await fetch("/docs/typography.html")).text();
      this._shadowRoot.innerHTML = viewHTML;
    }
  }
}

customElements.define("pt-typographypage", PTTypographyPageElement);
