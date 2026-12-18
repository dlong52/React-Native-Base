import type { AxiosResponse } from "axios";
import type { FieldInputProps, FormikHelpers, FormikProps } from "formik";

export interface AdditionalFormikProps {
  field: FieldInputProps<any>;
  form: FormikProps<any>;
}

export interface List<T> extends Array<T> {
  [index: number]: T;
}

export interface ResponseCommon<T = any> {
  data: T;
  message: string;
  status?: number;
}

export type PromiseResponseBase<T> = Promise<AxiosResponse<ResponseCommon<T>>>;

export enum Order {
  desc = "desc",
  asc = "asc",
}
export type OrderType = Order.desc | Order.asc;

export interface CommonFilters {
  order?: OrderType;
  page?: number;
  rowsPerPage?: number;
  orderBy?: string | number | symbol;
}

export interface SelectOption {
  label: string;
  value: any;
}

export interface DialogI<T> {
  isOpen: boolean;
  toggle: () => void;
  onSubmit?: (values: T, formikHelpers: FormikHelpers<T>) => void | Promise<any>;
}

export interface RequestPagingCommon {
  skip: number;
  take: number;
  filter?: string;
}

export interface ResponsePagingCommon<T> {
  totalCount: number;
  items: T;
}
