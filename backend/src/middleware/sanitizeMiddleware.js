const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const hasDangerousKey = (key) => key.startsWith("$") || key.includes(".");

const sanitizeValue = (value) => {
  if (Array.isArray(value)) {
    value.forEach((item) => sanitizeValue(item));
    return;
  }

  if (!isPlainObject(value)) {
    return;
  }

  Object.keys(value).forEach((key) => {
    if (hasDangerousKey(key)) {
      delete value[key];
      return;
    }

    sanitizeValue(value[key]);
  });
};

export const sanitizeRequest = (req, _res, next) => {
  ["body", "params", "query"].forEach((key) => {
    if (req[key]) {
      sanitizeValue(req[key]);
    }
  });

  next();
};

