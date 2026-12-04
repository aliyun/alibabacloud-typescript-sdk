// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order by the specified field. Default value: false, which indicates descending order.
   */
  ascOrder?: boolean;
  /**
   * @remarks
   * The sort field. Valid values: size, price, suggestedPrice, savedPrice, lastAccessTime, and createTime. Default value: savedPrice.
   * 
   * @example
   * savedPrice
   */
  orderColumn?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records to return per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The partition name or partition expression prefix. If omitted, all partitions are queried.
   * 
   * @example
   * ds=20260101
   */
  partition?: string;
  /**
   * @remarks
   * The MaxCompute region ID. If omitted, the region in the request context is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The schema to which the table belongs. Default value: default.
   * 
   * @example
   * default
   */
  schema?: string;
  /**
   * @remarks
   * The suggested storage type. Valid values: standard (standard storage), lowfrequency (low-frequency storage), and longterm (long-term storage).
   * 
   * @example
   * lowfrequency
   */
  suggestType?: string;
  /**
   * @remarks
   * The table name prefix. If omitted, all tables are queried.
   * 
   * @example
   * sales
   */
  table?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant in the request context is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The current storage type. Valid values: standard (standard storage), lowfrequency (low-frequency storage), and longterm (long-term storage).
   * 
   * @example
   * standard
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      orderColumn: 'orderColumn',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      partition: 'partition',
      region: 'region',
      schema: 'schema',
      suggestType: 'suggestType',
      table: 'table',
      tenantId: 'tenantId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ascOrder: 'boolean',
      orderColumn: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      partition: 'string',
      region: 'string',
      schema: 'string',
      suggestType: 'string',
      table: 'string',
      tenantId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

