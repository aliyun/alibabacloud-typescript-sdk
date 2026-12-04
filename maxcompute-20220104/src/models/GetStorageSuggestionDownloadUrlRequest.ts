// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionDownloadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order based on the specified field. Default value: false, which indicates descending order.
   */
  ascOrder?: boolean;
  /**
   * @remarks
   * The number of days of inactivity before data is transitioned to long-term storage. A value of -1 indicates that this rule is disabled. If both thresholds are set to -1, platform suggestions are exported.
   * 
   * @example
   * 180
   */
  dayToLongTerm?: number;
  /**
   * @remarks
   * The number of days of inactivity before data is transitioned to low-frequency storage. A value of -1 indicates that this rule is disabled. If both rules are enabled, the long-term threshold must be greater than the low-frequency threshold.
   * 
   * @example
   * 30
   */
  dayToLowFrequency?: number;
  /**
   * @remarks
   * The field used for sorting. Default value: savedPrice. Platform suggestions can be sorted by size, price, suggestedPrice, savedPrice, lastAccessTime, or createTime.
   * 
   * @example
   * savedPrice
   */
  orderColumn?: string;
  /**
   * @remarks
   * The prefix of the partition name or partition expression. If omitted, all partitions are queried.
   * 
   * @example
   * ds=20260101
   */
  partition?: string;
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
   * The suggested storage type. Valid values: standard, lowfrequency, and longterm.
   * 
   * @example
   * lowfrequency
   */
  suggestType?: string;
  /**
   * @remarks
   * The prefix of the table name. If omitted, all tables are queried.
   * 
   * @example
   * sales
   */
  table?: string;
  /**
   * @remarks
   * The current storage type. Valid values: standard, lowfrequency, and longterm.
   * 
   * @example
   * standard
   */
  type?: string;
  /**
   * @remarks
   * Specifies whether to return an OSS download URL that uses a VPC endpoint. Default value: false.
   */
  useVpcEndpoint?: boolean;
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      dayToLongTerm: 'dayToLongTerm',
      dayToLowFrequency: 'dayToLowFrequency',
      orderColumn: 'orderColumn',
      partition: 'partition',
      schema: 'schema',
      suggestType: 'suggestType',
      table: 'table',
      type: 'type',
      useVpcEndpoint: 'useVpcEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ascOrder: 'boolean',
      dayToLongTerm: 'number',
      dayToLowFrequency: 'number',
      orderColumn: 'string',
      partition: 'string',
      schema: 'string',
      suggestType: 'string',
      table: 'string',
      type: 'string',
      useVpcEndpoint: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

