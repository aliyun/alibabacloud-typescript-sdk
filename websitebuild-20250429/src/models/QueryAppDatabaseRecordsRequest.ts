// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and that has standard CMS initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The cursor object that consists of UpdatedAt and Id.
   */
  cursor?: { [key: string]: any };
  /**
   * @remarks
   * The array of filters.
   */
  filters?: { [key: string]: any }[];
  /**
   * @remarks
   * The array of relations to expand.
   */
  include?: string[];
  /**
   * @remarks
   * Specifies whether to include soft-deleted primary records. Default value: false.
   * 
   * @example
   * false
   */
  includeDeleted?: boolean;
  /**
   * @remarks
   * Specifies whether to include soft-deleted child records when expanding associated data. Default value: false.
   * 
   * @example
   * false
   */
  includeDeletedChildren?: boolean;
  /**
   * @remarks
   * Specifies whether to calculate the total number of records that meet the filter conditions. By default, standard pagination calculates the total number, whereas cursor pagination does not.
   * 
   * @example
   * true
   */
  needTotal?: boolean;
  /**
   * @remarks
   * The sort array.
   */
  orderBy?: { [key: string]: any }[];
  /**
   * @remarks
   * The page number for standard pagination. The value starts from 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of records per page. Default value: 20. The maximum value is 200 for standard pagination and 500 for cursor pagination.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The pagination mode. offset queries by page number, and cursor queries by cursor. Default value: offset.
   * 
   * @example
   * offset
   */
  paginationMode?: string;
  /**
   * @remarks
   * The array of public API field projections.
   */
  select?: string[];
  /**
   * @remarks
   * The name of the site content table. Use lowercase letters for the table name. The valid values depend on the operation. For example, products represents items.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      cursor: 'Cursor',
      filters: 'Filters',
      include: 'Include',
      includeDeleted: 'IncludeDeleted',
      includeDeletedChildren: 'IncludeDeletedChildren',
      needTotal: 'NeedTotal',
      orderBy: 'OrderBy',
      page: 'Page',
      pageSize: 'PageSize',
      paginationMode: 'PaginationMode',
      select: 'Select',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      cursor: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      filters: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      include: { 'type': 'array', 'itemType': 'string' },
      includeDeleted: 'boolean',
      includeDeletedChildren: 'boolean',
      needTotal: 'boolean',
      orderBy: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      page: 'number',
      pageSize: 'number',
      paginationMode: 'string',
      select: { 'type': 'array', 'itemType': 'string' },
      table: 'string',
    };
  }

  validate() {
    if(this.cursor) {
      $dara.Model.validateMap(this.cursor);
    }
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.include)) {
      $dara.Model.validateArray(this.include);
    }
    if(Array.isArray(this.orderBy)) {
      $dara.Model.validateArray(this.orderBy);
    }
    if(Array.isArray(this.select)) {
      $dara.Model.validateArray(this.select);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

