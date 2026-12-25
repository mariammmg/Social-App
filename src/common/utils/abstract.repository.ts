import { Model, QueryFilter, UpdateQuery } from "mongoose";

export abstract class AbstractRepository<T> {
  constructor(
    private readonly model: Model<T>
  ) {}

  async create(data: T) {
    return this.model.create(data);
  }

  async getOne(filter: QueryFilter<T>) {
    return this.model.findOne(filter,{},{lean:true});
  }

  async deleteOne(filter: QueryFilter<T>) {
    return this.model.deleteOne(filter);
  }

  async updateOne(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>
  ) {
    return this.model.findOneAndUpdate(filter, update, {
      returnDocument: "after"
    });
  }
}