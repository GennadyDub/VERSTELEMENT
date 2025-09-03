export class Modal {
  private modal: HTMLElement;
  private closeBtn: HTMLElement | null;

  constructor(selector: string) {
    const modal = document.querySelector<HTMLElement>(selector);
    if (!modal) throw new Error(`Modal ${selector} not found`);
    this.modal = modal;
    this.closeBtn = modal.querySelector(".modal__close");

    this.bindEvents();
  }

  private bindEvents() {
    this.closeBtn?.addEventListener("click", () => this.close());
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen()) {
        this.close();
      }
    });
  }

  open() {
    this.modal.classList.add("modal--open");
    document.body.style.overflow = "hidden";
  }

  close() {
    this.modal.classList.remove("modal--open");
    document.body.style.overflow = "";
  }

  isOpen(): boolean {
    return this.modal.classList.contains("modal--open");
  }
}
