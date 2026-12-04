// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSuggestionEstimateSummaryResponseBodyDataStorageCostInfoList extends $dara.Model {
  /**
   * @remarks
   * The difference in access cost caused by the plan change. The currency is specified by priceUnit.
   * 
   * @example
   * 4
   */
  costInputAmountPrice?: number;
  /**
   * @remarks
   * The amount of accessed data in the current plan. The unit is specified by inputAmountUnit.
   * 
   * @example
   * 24
   */
  inputAmount?: number;
  /**
   * @remarks
   * The current access cost. The currency is specified by priceUnit.
   * 
   * @example
   * 8
   */
  inputAmountPrice?: number;
  /**
   * @remarks
   * The unit of the current accessed data amount.
   * 
   * @example
   * GB
   */
  inputAmountUnit?: string;
  /**
   * @remarks
   * The current storage cost. The currency is specified by priceUnit.
   * 
   * @example
   * 100
   */
  price?: number;
  /**
   * @remarks
   * The currency of the cost. RMB indicates RMB. DOLLAR indicates USD.
   * 
   * @example
   * RMB
   */
  priceUnit?: string;
  /**
   * @remarks
   * The name of the MaxCompute project to which the summary belongs.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The estimated storage cost saved after the suggestion is applied. The currency is specified by priceUnit.
   * 
   * @example
   * 35
   */
  savedPrice?: number;
  /**
   * @remarks
   * The current storage capacity. The unit is specified by unit.
   * 
   * @example
   * 120
   */
  size?: number;
  /**
   * @remarks
   * The estimated amount of accessed data attributed to this storage type under the suggested plan. The unit is specified by suggestedInputAmountUnit.
   * 
   * @example
   * 20
   */
  suggestedInputAmount?: number;
  /**
   * @remarks
   * The estimated access cost under the suggested plan. The currency is specified by priceUnit.
   * 
   * @example
   * 12
   */
  suggestedInputAmountPrice?: number;
  /**
   * @remarks
   * The unit of the estimated accessed data amount.
   * 
   * @example
   * GB
   */
  suggestedInputAmountUnit?: string;
  /**
   * @remarks
   * The estimated storage cost after the suggested plan is applied. The currency is specified by priceUnit.
   * 
   * @example
   * 65
   */
  suggestedPrice?: number;
  /**
   * @remarks
   * The estimated storage capacity of this storage type after the suggestion is implemented. The unit is specified by suggestedUnit.
   * 
   * @example
   * 75
   */
  suggestedSize?: number;
  /**
   * @remarks
   * The unit of the estimated storage capacity after the plan is implemented.
   * 
   * @example
   * GB
   */
  suggestedUnit?: string;
  /**
   * @remarks
   * The summary dimension. standardStorage, lowFreqStorage, and longTermStorage indicate standard, infrequent access, and long-term storage respectively. totalStorage indicates the total.
   * 
   * @example
   * standardStorage
   */
  type?: string;
  /**
   * @remarks
   * The unit of the current storage capacity.
   * 
   * @example
   * GB
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      costInputAmountPrice: 'costInputAmountPrice',
      inputAmount: 'inputAmount',
      inputAmountPrice: 'inputAmountPrice',
      inputAmountUnit: 'inputAmountUnit',
      price: 'price',
      priceUnit: 'priceUnit',
      project: 'project',
      savedPrice: 'savedPrice',
      size: 'size',
      suggestedInputAmount: 'suggestedInputAmount',
      suggestedInputAmountPrice: 'suggestedInputAmountPrice',
      suggestedInputAmountUnit: 'suggestedInputAmountUnit',
      suggestedPrice: 'suggestedPrice',
      suggestedSize: 'suggestedSize',
      suggestedUnit: 'suggestedUnit',
      type: 'type',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      costInputAmountPrice: 'number',
      inputAmount: 'number',
      inputAmountPrice: 'number',
      inputAmountUnit: 'string',
      price: 'number',
      priceUnit: 'string',
      project: 'string',
      savedPrice: 'number',
      size: 'number',
      suggestedInputAmount: 'number',
      suggestedInputAmountPrice: 'number',
      suggestedInputAmountUnit: 'string',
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

export class GetStorageSuggestionEstimateSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The prompt returned when the estimation is incomplete. You can perform a parameter query later with the original parameters after receiving this prompt.
   * 
   * @example
   * Storage cost estimation in progress
   */
  comment?: string;
  /**
   * @remarks
   * The date to which the estimation result belongs, in the yyyyMMdd format.
   * 
   * @example
   * 20260102
   */
  date?: string;
  /**
   * @remarks
   * The estimation results summarized by storage type and overall total.
   */
  storageCostInfoList?: GetStorageSuggestionEstimateSummaryResponseBodyDataStorageCostInfoList[];
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      date: 'date',
      storageCostInfoList: 'storageCostInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      date: 'string',
      storageCostInfoList: { 'type': 'array', 'itemType': GetStorageSuggestionEstimateSummaryResponseBodyDataStorageCostInfoList },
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

export class GetStorageSuggestionEstimateSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The estimation summary for the specified project. If computation is in progress, a comment is returned.
   */
  data?: GetStorageSuggestionEstimateSummaryResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting API calls.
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
      data: GetStorageSuggestionEstimateSummaryResponseBodyData,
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

