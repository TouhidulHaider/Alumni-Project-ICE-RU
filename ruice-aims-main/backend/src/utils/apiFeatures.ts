import { Document, Query } from "mongoose";

interface QueryString {
  keyword?: string;
  page?: string | number;
  limit?: string | number;
  [key: string]: any;
}

class ApiFeatures<T extends Document> {
  query: Query<T[], T>;
  queryString: QueryString;

  constructor(query: Query<T[], T>, queryString: QueryString) {
    this.query = query;
    this.queryString = queryString;
  }

  search(fields: string[] = []): ApiFeatures<T> {
    const keyword = this.queryString.keyword;
    if (keyword && fields.length > 0) {
      const regex = new RegExp(keyword, "i");
      const orQuery = fields.map((field) => ({ [field]: regex }));
      this.query = this.query.find({ $or: orQuery });
    }
    return this;
  }

  filter(): ApiFeatures<T> {
    const queryCopy = { ...this.queryString };
    // Removing fields from query
    const removeFields = ["keyword", "limit", "page"];
    removeFields.forEach((key) => delete queryCopy[key]);

    // Filter for price and rating
    let queryStr = JSON.stringify(queryCopy);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort(): ApiFeatures<T> {
    if (this.queryString.sort) {
      const sortBy = (this.queryString.sort as string).split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort("-createdAt"); // default
    }
    return this;
  }

  pagination(resultsPerPage: number): ApiFeatures<T> {
    const currentPage = Number(this.queryString.page) || 1;
    const skip = resultsPerPage * (currentPage - 1);

    this.query = this.query.limit(resultsPerPage).skip(skip);
    return this;
  }
}

export default ApiFeatures;
