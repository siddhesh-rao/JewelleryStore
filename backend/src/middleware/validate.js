import ApiError from "../utils/ApiError.js";

const formatIssues = (issues) =>
  issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));

export const validate =
  (schema, source = "body") =>
  (req, _res, next) => {
    const parseResult = schema.safeParse(req[source]);

    if (!parseResult.success) {
      return next(new ApiError(400, "Validation failed", formatIssues(parseResult.error.issues)));
    }

    req.validated = req.validated || {};
    req.validated[source] = parseResult.data;
    next();
  };

