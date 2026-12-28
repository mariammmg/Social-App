import { Model, ProjectionType, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";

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
  async getAll(
  filter: QueryFilter<T> ,
  projection?: ProjectionType<T>,
  options?: QueryOptions<T>
) {
  return this.model.find(filter, projection, options);
}
}