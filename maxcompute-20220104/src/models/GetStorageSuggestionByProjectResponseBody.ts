// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionByProjectResponseBodyDataStorageSuggestionInfoList extends $dara.Model {
  /**
   * @remarks
   * The creation time of the table or partition, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1764547200
   */
  createTime?: number;
  /**
   * @remarks
   * The most recent access time recorded, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1767225600
   */
  lastAccessTime?: number;
  /**
   * @remarks
   * The partition expression. This field may not be returned for table-level records.
   * 
   * @example
   * ds=20260101
   */
  partition?: string;
  /**
   * @remarks
   * The current storage cost. The currency is specified by the priceUnit field.
   * 
   * @example
   * 100
   */
  price?: number;
  /**
   * @remarks
   * The currency of the cost. RMB indicates Chinese yuan, and DOLLAR indicates US dollars.
   * 
   * @example
   * RMB
   */
  priceUnit?: string;
  /**
   * @remarks
   * The name of the MaxCompute project to which the table belongs.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The estimated storage cost savings after the suggestion is applied. The currency is specified by the priceUnit field.
   * 
   * @example
   * 35
   */
  savedPrice?: number;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * default
   */
  schema?: string;
  /**
   * @remarks
   * The current storage volume. The unit is specified by the unit field.
   * 
   * @example
   * 120
   */
  size?: number;
  /**
   * @remarks
   * The estimated storage cost after the suggested plan is applied. The currency is specified by the priceUnit field.
   * 
   * @example
   * 65
   */
  suggestedPrice?: number;
  /**
   * @remarks
   * The suggested storage type. The valid values are the same as those of the type field.
   * 
   * @example
   * lowFreqStorage
   */
  suggestedType?: string;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * sales_detail
   */
  table?: string;
  /**
   * @remarks
   * The current storage type. Valid values: standardStorage (standard storage), lowFreqStorage (low-frequency storage), and longTermStorage (long-term storage).
   * 
   * @example
   * standardStorage
   */
  type?: string;
  /**
   * @remarks
   * The unit of the current storage volume.
   * 
   * @example
   * GB
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      lastAccessTime: 'lastAccessTime',
      partition: 'partition',
      price: 'price',
      priceUnit: 'priceUnit',
      project: 'project',
      savedPrice: 'savedPrice',
      schema: 'schema',
      size: 'size',
      suggestedPrice: 'suggestedPrice',
      suggestedType: 'suggestedType',
      table: 'table',
      type: 'type',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      lastAccessTime: 'number',
      partition: 'string',
      price: 'number',
      priceUnit: 'string',
      project: 'string',
      savedPrice: 'number',
      schema: 'string',
      size: 'number',
      suggestedPrice: 'number',
      suggestedType: 'string',
      table: 'string',
      type: 'string',
      unit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStorageSuggestionByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The date to which the statistics apply, in the yyyyMMdd format.
   * 
   * @example
   * 20260101
   */
  date?: string;
  /**
   * @remarks
   * The actual page number of the current query. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size used in the current query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The tiered storage suggestions at the table or partition level.
   */
  storageSuggestionInfoList?: GetStorageSuggestionByProjectResponseBodyDataStorageSuggestionInfoList[];
  /**
   * @remarks
   * The total number of records that meet the filter conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      storageSuggestionInfoList: 'storageSuggestionInfoList',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      storageSuggestionInfoList: { 'type': 'array', 'itemType': GetStorageSuggestionByProjectResponseBodyDataStorageSuggestionInfoList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.storageSuggestionInfoList)) {
      $dara.Model.validateArray(this.storageSuggestionInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStorageSuggestionByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The tiered storage suggestions for tables and partitions, and the pagination information.
   */
  data?: GetStorageSuggestionByProjectResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. You can provide this identifier when troubleshooting call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetStorageSuggestionByProjectResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

