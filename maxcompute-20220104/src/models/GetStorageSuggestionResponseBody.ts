// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionResponseBodyDataStorageSuggestionInfoList extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   */
  createTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   */
  lastAccessTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   */
  partition?: string;
  /**
   * @remarks
   * The current storage cost. For the currency, see priceUnit.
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
   * The estimated storage cost saved after applying the suggestions. For the currency, see priceUnit.
   * 
   * @example
   * 35
   */
  savedPrice?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   */
  schema?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   */
  size?: number;
  /**
   * @remarks
   * The estimated storage cost after applying the suggested plan. For the currency, see priceUnit.
   * 
   * @example
   * 65
   */
  suggestedPrice?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   */
  suggestedType?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   */
  table?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   */
  type?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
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

export class GetStorageSuggestionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The date corresponding to the statistical data, in the format of yyyyMMdd.
   * 
   * @example
   * 20260101
   */
  date?: string;
  /**
   * @remarks
   * The actual page number of the query. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size used for the query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of suggestions aggregated by project. Each record corresponds to a project.
   */
  storageSuggestionInfoList?: GetStorageSuggestionResponseBodyDataStorageSuggestionInfoList[];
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
      storageSuggestionInfoList: { 'type': 'array', 'itemType': GetStorageSuggestionResponseBodyDataStorageSuggestionInfoList },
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

export class GetStorageSuggestionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The project-level tiered storage suggestions and pagination information.
   */
  data?: GetStorageSuggestionResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting call issues.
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
      data: GetStorageSuggestionResponseBodyData,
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

