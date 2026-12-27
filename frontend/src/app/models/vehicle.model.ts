export interface VehicleDto {
  id: number;
  plateNumber: string;
  model: string;
  type: number;
  year: number;
  photoUrl: string;
}

export interface PagedResponse<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
