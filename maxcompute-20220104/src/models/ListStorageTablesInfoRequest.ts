// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStorageTablesInfoRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order when orderColumn is specified. A value of true indicates ascending order, and a value of false indicates descending order. Default value: false.
   * 
   * @example
   * false
   */
  ascOrder?: boolean;
  /**
   * @remarks
   * The statistical snapshot date. The format is yyyyMMdd. The date must be earlier than the current day.
   * 
   * This parameter is required.
   * 
   * @example
   * 20251125
   */
  date?: string;
  /**
   * @remarks
   * The field used for sorting. Valid values: totalStorageFileCount, totalStorage, standardStorageFileCount, standardStorage, longTermStorageFileCount, longTermStorage, lowFreqStorageFileCount, lowFreqStorage, totalFrequency, and totalInputAmount. If this parameter is not specified, no sorting is applied.
   * 
   * @example
   * totalStorage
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
   * The number of entries per page. Default value: 10. Maximum value: 100. If the value exceeds 100, it is processed as 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The number of days to look back for calculating the total storage change rate. The value must be greater than 0. Default value: 1. For example, a value of 7 indicates that the storage usage on the statistical date is compared with the snapshot from 7 days ago.
   * 
   * @example
   * 7
   */
  recentDays?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The name of the schema to query. If this parameter is not specified, the default schema is queried.
   * 
   * @example
   * default
   */
  schema?: string;
  /**
   * @remarks
   * The table name prefix used to filter tables by name. For example, sales matches tables whose names start with sales.
   * 
   * @example
   * sales
   */
  tablePrefix?: string;
  /**
   * @remarks
   * The tenant ID. You can view the tenant ID by logging on to the MaxCompute console and choosing **Tenant Management** > **Tenant Properties** in the left-side navigation pane.
   * 
   * @example
   * 28074710977****
   */
  tenantId?: string;
  /**
   * @remarks
   * The storage type filter. Valid values:
   * - standardStorage: standard storage
   * - lowFreqStorage: infrequent access storage
   * - longTermStorage: long-term storage
   * - mixedStorage: mixed storage
   * If this parameter is not specified, tables are not filtered by storage type.
   */
  types?: string[];
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      date: 'date',
      orderColumn: 'orderColumn',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      recentDays: 'recentDays',
      region: 'region',
      schema: 'schema',
      tablePrefix: 'tablePrefix',
      tenantId: 'tenantId',
      types: 'types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ascOrder: 'boolean',
      date: 'string',
      orderColumn: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      recentDays: 'number',
      region: 'string',
      schema: 'string',
      tablePrefix: 'string',
      tenantId: 'string',
      types: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

