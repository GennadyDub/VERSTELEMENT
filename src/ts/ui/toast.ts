export class Toast {
  private el: HTMLElement;

  constructor() {
    const toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
    this.el = toast;
  }

  show(message: string, duration = 3000) {
    this.el.textContent = message;
    this.el.classList.add("toast--show");

    setTimeout(() => {
      this.el.classList.remove("toast--show");
    }, duration);
  }
}
