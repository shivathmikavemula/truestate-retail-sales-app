import { buildFilterOptions } from "../services/filterService.js";

export function getFilterOptions(req, res, next) {
  try {
    const options = buildFilterOptions();
    res.json(options);
  } catch (err) {
    next(err);
  }
}
