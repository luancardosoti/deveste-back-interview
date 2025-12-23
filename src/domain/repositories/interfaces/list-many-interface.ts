export interface IListManyRequest {
  sort?: string;
  query?: string;
  pageIndex?: number;
  pageSize?: number;
}

export interface IListManyResponse<T> {
  data: T;
  count: number;
}