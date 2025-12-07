import { getSales } from "../services/salesService.js";

export function listSales(req, res, next) {
  try {
    const {
      search = "",
      regions,
      genders,
      minAge,
      maxAge,
      categories,
      tags,
      paymentMethods,
      startDate,
      endDate,
      sortBy = "date",
      sortOrder = "desc",
      page = 1,
      pageSize = 10,
    } = req.query;

    const filters = {
      regions: regions ? regions.split(",") : [],
      genders: genders ? genders.split(",") : [],
      categories: categories ? categories.split(",") : [],
      tags: tags ? tags.split(",") : [],
      paymentMethods: paymentMethods ? paymentMethods.split(",") : [],
      minAge: minAge ? Number(minAge) : undefined,
      maxAge: maxAge ? Number(maxAge) : undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    };

    const sort = { sortBy, sortOrder };
    const pagination = {
      page: Number(page) || 1,
      pageSize: Number(pageSize) || 10,
    };

    const result = getSales({ search, filters, sort, pagination });
    res.json(result);
  } catch (err) {
    next(err);
  }
}
