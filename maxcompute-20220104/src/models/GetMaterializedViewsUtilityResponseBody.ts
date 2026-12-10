// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMaterializedViewsUtilityResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The benefit statistics date in the yyyyMMdd format.
   * 
   * @example
   * 20261124
   */
  ds?: string;
  /**
   * @remarks
   * **[Deprecated]** A single project name is not populated during summarization.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  projectName?: string;
  /**
   * @remarks
   * The saved computing volume. The unit is specified by savedCalculationUnit.
   * 
   * @example
   * 5
   */
  savedCalculation?: number;
  /**
   * @remarks
   * The estimated computing costs based on the saved computing volume. The currency is specified by savedCalculationPriceUnit.
   * 
   * @example
   * 1.5
   */
  savedCalculationPrice?: number;
  /**
   * @remarks
   * The currency of the estimated computing cost savings. Valid values: RMB (Chinese yuan) and DOLLAR (US dollar).
   * 
   * @example
   * RMB
   */
  savedCalculationPriceUnit?: string;
  /**
   * @remarks
   * The computing volume unit. Valid values: B, KB, MB, GB, TB, and PB.
   * 
   * @example
   * GB
   */
  savedCalculationUnit?: string;
  /**
   * @remarks
   * The saved compute resource usage in CU hours.
   * 
   * @example
   * 14.5
   */
  savedCu?: number;
  /**
   * @remarks
   * **[Deprecated]** The backend does not populate this field. For the estimated computing cost savings, see savedCalculationPrice.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  savedPrice?: number;
  /**
   * @remarks
   * **[Deprecated]** The backend does not populate this field. For the currency, see savedCalculationPriceUnit.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  savedPriceUnit?: string;
  /**
   * @remarks
   * The saved computing duration for jobs. The unit is specified by savedTimeUnit.
   * 
   * @example
   * 35
   */
  savedTime?: number;
  /**
   * @remarks
   * The duration unit. Valid values: s (seconds), m (minutes), h (hours), and d (days).
   * 
   * @example
   * m
   */
  savedTimeUnit?: string;
  /**
   * @remarks
   * The number of times the materialized view is used by jobs.
   * 
   * @example
   * 36
   */
  usageNum?: number;
  static names(): { [key: string]: string } {
    return {
      ds: 'ds',
      projectName: 'projectName',
      savedCalculation: 'savedCalculation',
      savedCalculationPrice: 'savedCalculationPrice',
      savedCalculationPriceUnit: 'savedCalculationPriceUnit',
      savedCalculationUnit: 'savedCalculationUnit',
      savedCu: 'savedCu',
      savedPrice: 'savedPrice',
      savedPriceUnit: 'savedPriceUnit',
      savedTime: 'savedTime',
      savedTimeUnit: 'savedTimeUnit',
      usageNum: 'usageNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ds: 'string',
      projectName: 'string',
      savedCalculation: 'number',
      savedCalculationPrice: 'number',
      savedCalculationPriceUnit: 'string',
      savedCalculationUnit: 'string',
      savedCu: 'number',
      savedPrice: 'number',
      savedPriceUnit: 'string',
      savedTime: 'number',
      savedTimeUnit: 'string',
      usageNum: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMaterializedViewsUtilityResponseBody extends $dara.Model {
  /**
   * @remarks
   * The summary results of materialized view benefits.
   */
  data?: GetMaterializedViewsUtilityResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when you troubleshoot API call issues.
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
      data: GetMaterializedViewsUtilityResponseBodyData,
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

