// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionEstimateInfoRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order based on the specified field. Default value: false, which indicates descending order.
   */
  ascOrder?: boolean;
  /**
   * @remarks
   * The number of days of inactivity before data is transitioned to long-term storage. A value of -1 indicates that this rule is disabled. At least one rule must be enabled for estimation.
   * 
   * This parameter is required.
   * 
   * @example
   * 180
   */
  dayToLongTerm?: number;
  /**
   * @remarks
   * The number of days of inactivity before data is transitioned to infrequent access storage. A value of -1 indicates that this rule is disabled. If both rules are enabled, the long-term threshold must be greater than the infrequent access threshold.
   * 
   * This parameter is required.
   * 
   * @example
   * 30
   */
  dayToLowFrequency?: number;
  /**
   * @remarks
   * The field used for sorting. Valid values: size, price, suggestedPrice, savedPrice, lastAccessTime, createTime, inputAmount, inputAmountFrequency, inputAmountPrice, suggestedInputAmountPrice, inputAmountCostPrice, and totalSavedPrice. Default value: savedPrice.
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
   * The recommended storage type. Valid values: standard, lowfrequency, and longterm.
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
   * The current storage type. Valid values: standard, lowfrequency, and longterm.
   * 
   * @example
   * standard
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      dayToLongTerm: 'dayToLongTerm',
      dayToLowFrequency: 'dayToLowFrequency',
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
      dayToLongTerm: 'number',
      dayToLowFrequency: 'number',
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

