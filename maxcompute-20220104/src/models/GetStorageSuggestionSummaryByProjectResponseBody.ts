// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionSummaryByProjectResponseBodyDataStorageCostInfoList extends $dara.Model {
  /**
   * @remarks
   * The current storage cost. The currency is indicated by priceUnit.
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
   * The name of the MaxCompute project to which this summary belongs.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The estimated storage cost saved after applying the suggestion. The currency is indicated by priceUnit.
   * 
   * @example
   * 35
   */
  savedPrice?: number;
  /**
   * @remarks
   * The current storage volume. The unit is indicated by unit.
   * 
   * @example
   * 120
   */
  size?: number;
  /**
   * @remarks
   * The estimated storage cost after applying the suggested plan. The currency is indicated by priceUnit.
   * 
   * @example
   * 65
   */
  suggestedPrice?: number;
  /**
   * @remarks
   * The estimated storage volume of this storage type after implementing the suggestion. The unit is indicated by suggestedUnit.
   * 
   * @example
   * 75
   */
  suggestedSize?: number;
  /**
   * @remarks
   * The unit of the estimated storage volume after the plan is implemented.
   * 
   * @example
   * GB
   */
  suggestedUnit?: string;
  /**
   * @remarks
   * The aggregation dimension. standardStorage, lowFreqStorage, and longTermStorage indicate standard, low-frequency, and long-term storage respectively, and totalStorage indicates the total.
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
      price: 'price',
      priceUnit: 'priceUnit',
      project: 'project',
      savedPrice: 'savedPrice',
      size: 'size',
      suggestedPrice: 'suggestedPrice',
      suggestedSize: 'suggestedSize',
      suggestedUnit: 'suggestedUnit',
      type: 'type',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      price: 'number',
      priceUnit: 'string',
      project: 'string',
      savedPrice: 'number',
      size: 'number',
      suggestedPrice: 'number',
      suggestedSize: 'number',
      suggestedUnit: 'string',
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

export class GetStorageSuggestionSummaryByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The date corresponding to the statistics, in the yyyyMMdd format.
   * 
   * @example
   * 20260101
   */
  date?: string;
  /**
   * @remarks
   * The storage volume and costs aggregated by storage type and overall total.
   */
  storageCostInfoList?: GetStorageSuggestionSummaryByProjectResponseBodyDataStorageCostInfoList[];
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      storageCostInfoList: 'storageCostInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      storageCostInfoList: { 'type': 'array', 'itemType': GetStorageSuggestionSummaryByProjectResponseBodyDataStorageCostInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.storageCostInfoList)) {
      $dara.Model.validateArray(this.storageCostInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStorageSuggestionSummaryByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The tiered storage summary for the specified project.
   */
  data?: GetStorageSuggestionSummaryByProjectResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting API call issues.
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
      data: GetStorageSuggestionSummaryByProjectResponseBodyData,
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

