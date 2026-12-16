// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Use a site that the current account has permissions to manage and that has initialized the standard CMS.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The starting point for cursor-based pagination. Do not pass this parameter for the first query. For subsequent queries, pass the NextCursor value from the previous page as is, retaining six decimal places for the UTC time.
   * 
   * @example
   * {"UpdatedAt":"2026-12-15T08:30:20.123456Z","Id":"c45ac3e8-e885-4b8f-91c9-b5b9a3103c21"}
   */
  cursor?: { [key: string]: any };
  /**
   * @remarks
   * The list of filter conditions. Each condition specifies a field (Field), an operator (Op), and a comparison value (Value).
   */
  filters?: { [key: string]: any }[];
  /**
   * @remarks
   * The associated data to return simultaneously. For products, you can expand product_skus and product_category_links.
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
   * Specifies whether to count the total number of records that meet the conditions. Standard pagination counts the total by default, while cursor-based pagination does not.
   * 
   * @example
   * true
   */
  needTotal?: boolean;
  /**
   * @remarks
   * The sorting rules for standard paging. The Direction parameter can be set to asc or desc. Cursor-based paging is fixed in ascending order by update time and primary key.
   */
  orderBy?: { [key: string]: any }[];
  /**
   * @remarks
   * The page number for standard pagination. Pages start from 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of records per page. Default value: 20. Standard pagination supports up to 200 records per page, and cursor-based pagination supports up to 500 records per page.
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
   * The list of field names to return. When synchronizing records with versions, we recommend including id, revision, and updated_at.
   */
  select?: string[];
  /**
   * @remarks
   * The name of the site content table. Use lowercase table names. The available options depend on the operation. For example, products represents commodities.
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

