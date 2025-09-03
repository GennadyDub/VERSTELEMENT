export class FormValidator {
  private form: HTMLFormElement;

  constructor(form: HTMLFormElement) {
    this.form = form;
  }

  validate(): boolean {
    let valid = true;

    this.form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea").forEach((field) => {
      const error = field.nextElementSibling as HTMLElement | null;
      if (error && error.classList.contains("error-msg")) {
        error.remove();
      }

      if (!field.value.trim()) {
        valid = false;
        field.classList.add("is-error");
        this.showError(field, "This field is required");
      } else {
        field.classList.remove("is-error");
      }

      if (field.type === "email" && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
          valid = false;
          field.classList.add("is-error");
          this.showError(field, "Invalid email");
        }
      }
    });

    return valid;
  }

  private showError(field: HTMLInputElement | HTMLTextAreaElement, message: string) {
    const span = document.createElement("span");
    span.className = "error-msg";
    span.textContent = message;
    field.insertAdjacentElement("afterend", span);
  }
}
