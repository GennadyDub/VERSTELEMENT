import "../styles/main.scss";
import { Modal } from "./ui/modal";
import { Toast } from "./ui/toast";
import { FormValidator } from "./form/validator";
import { sendFormData } from "./api";

document.addEventListener("DOMContentLoaded", () => {
  const modal = new Modal("#contactModal");
  const toast = new Toast();

  const openBtn = document.querySelector<HTMLButtonElement>("#openModal");
  const form = document.querySelector<HTMLFormElement>("#contactForm");

  openBtn?.addEventListener("click", () => modal.open());

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const validator = new FormValidator(form);

    if (!validator.validate()) return;

    try {
      const formData = new FormData(form);
      await sendFormData(formData);
      toast.show("Your message successfully sent");
      modal.close();
      form.reset();
    } catch (err) {
      toast.show("Error sending message");
    }
  });
});
