// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvUtilityByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of times automatic materialized views are used to accelerate jobs.
   * 
   * @example
   * 12
   */
  count?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This field is not populated for range summaries.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  date?: string;
  /**
   * @remarks
   * The amount of compute data saved. The unit is specified by savedCalculationUnit.
   * 
   * @example
   * 180
   */
  savedCalculation?: number;
  /**
   * @remarks
   * The compute costs saved. The currency is specified by savedCalculationPriceUnit.
   * 
   * @example
   * 120
   */
  savedCalculationPrice?: number;
  /**
   * @remarks
   * The currency of the saved compute costs.
   * 
   * @example
   * RMB
   */
  savedCalculationPriceUnit?: string;
  /**
   * @remarks
   * The unit of the saved compute data.
   * 
   * @example
   * GB
   */
  savedCalculationUnit?: string;
  /**
   * @remarks
   * The amount of compute resources saved by automatic materialized views, in CU hours.
   * 
   * @example
   * 23.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The job compute time saved, in seconds.
   * 
   * @example
   * 4800
   */
  savedTime?: number;
  /**
   * @remarks
   * The average storage occupied during the statistical period. The unit is specified by usedStorageUnit.
   * 
   * @example
   * 50
   */
  usedStorage?: number;
  /**
   * @remarks
   * The unit of the average storage usage.
   * 
   * @example
   * GB
   */
  usedStorageUnit?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
      date: 'date',
      savedCalculation: 'savedCalculation',
      savedCalculationPrice: 'savedCalculationPrice',
      savedCalculationPriceUnit: 'savedCalculationPriceUnit',
      savedCalculationUnit: 'savedCalculationUnit',
      savedCu: 'savedCu',
      savedTime: 'savedTime',
      usedStorage: 'usedStorage',
      usedStorageUnit: 'usedStorageUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      date: 'string',
      savedCalculation: 'number',
      savedCalculationPrice: 'number',
      savedCalculationPriceUnit: 'string',
      savedCalculationUnit: 'string',
      savedCu: 'number',
      savedTime: 'number',
      usedStorage: 'number',
      usedStorageUnit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAutoMvUtilityByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The benefit summary of automatic materialized views within the specified range.
   */
  data?: GetAutoMvUtilityByProjectResponseBodyData;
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
      data: GetAutoMvUtilityByProjectResponseBodyData,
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

