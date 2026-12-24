export const parseArrayField = (field) => {
  if (field === undefined) return undefined;
  if (Array.isArray(field)) {
    return field.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof field === "string") {
    const trimmed = field.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // fallback to comma-separated parsing
      }
    }
    return trimmed
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

export const parseBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
};

export const parseNumber = (value) => {
  if (value === undefined || value === "") return undefined;
  const num = Number(value);
  return Number.isNaN(num) ? value : num;
};

export const handleControllerError = (res, error, fallbackMessage) => {
  console.error(`${fallbackMessage}:`, error);
  if (error?.name === "ValidationError" || error?.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: error.name === "ValidationError" ? "Validation failed" : "Invalid ID",
      error: error.message,
    });
  }
  if (error?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate entry",
      error: error.message,
    });
  }
  return res.status(500).json({
    success: false,
    message: fallbackMessage,
    error: error?.message || "Internal server error",
  });
};
