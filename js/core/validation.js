const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const isEmail = (value) => EMAIL_PATTERN.test(value.trim());

export const isPhone = (value) => PHONE_PATTERN.test(value.replace(/\s+/g, ""));

export const rules = {
  required: (message = "This field is required.") => (value) => (value.trim() ? "" : message),
  minLength: (length, message) => (value) => (value.trim().length >= length ? "" : message),
  email: (message = "Enter a valid email address.") => (value) => (isEmail(value) ? "" : message),
  phone: (message = "Enter a valid 10-digit mobile number.") => (value) => (isPhone(value) ? "" : message),
  pattern: (regex, message) => (value) => (regex.test(value.trim()) ? "" : message),
  check: (predicate, message) => (value) => (predicate(value) ? "" : message)
};

const setFieldError = (field, message) => {
  const wrapper = field.closest(".field");
  const error = wrapper?.querySelector(".field-error");
  field.setAttribute("aria-invalid", Boolean(message));
  wrapper?.classList.toggle("has-error", Boolean(message));
  wrapper?.classList.toggle("is-valid", !message && Boolean(field.value.trim()));
  if (error) error.textContent = message;
};

export const createValidator = (form, schema) => {
  const validateField = (name) => {
    const field = form.elements[name];
    const message = schema[name].map((rule) => rule(field.value)).find(Boolean) ?? "";
    setFieldError(field, message);
    return !message;
  };

  Object.keys(schema).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => field.value && validateField(name));
    field.addEventListener("input", () => field.hasAttribute("aria-invalid") && validateField(name));
  });

  return {
    validate() {
      const results = Object.keys(schema).map(validateField);
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return results.every(Boolean);
    },
    reset() {
      Object.keys(schema).forEach((name) => {
        const field = form.elements[name];
        setFieldError(field, "");
        field.removeAttribute("aria-invalid");
        field.closest(".field")?.classList.remove("is-valid");
      });
    }
  };
};
