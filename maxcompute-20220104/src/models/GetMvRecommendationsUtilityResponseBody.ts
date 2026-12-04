// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMvRecommendationsUtilityResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The proportion of the compute volume of jobs that may benefit. Valid values: 0 to 1.
   * 
   * @example
   * 0.25
   */
  calculationRate?: number;
  /**
   * @remarks
   * The proportion of CU hours consumed by jobs that may benefit. Valid values: 0 to 1.
   * 
   * @example
   * 0.25
   */
  costCuRate?: number;
  /**
   * @remarks
   * The estimated compute volume required to create all recommended materialized views. For the unit, see cseTotalCalculationUnit.
   * 
   * @example
   * 5
   */
  cseTotalCalculation?: number;
  /**
   * @remarks
   * The conversion unit for the estimated compute volume required to create all recommended views.
   * 
   * @example
   * GB
   */
  cseTotalCalculationUnit?: string;
  /**
   * @remarks
   * The date of the recommendation statistics, in the yyyyMMdd format.
   * 
   * @example
   * 20261120
   */
  ds?: string;
  /**
   * @remarks
   * The compute volume of jobs that may benefit. For the unit, see effectedCalculationUnit.
   * 
   * @example
   * 50
   */
  effectedCalculation?: number;
  /**
   * @remarks
   * The conversion unit for the compute volume of jobs that may benefit.
   * 
   * @example
   * GB
   */
  effectedCalculationUnit?: string;
  /**
   * @remarks
   * The compute resource usage consumed by jobs that may benefit, in CU hours.
   * 
   * @example
   * 125
   */
  effectedCostCu?: number;
  /**
   * @remarks
   * The number of job instances that may benefit from materialized view recommendations.
   * 
   * @example
   * 25
   */
  effectedInstanceCount?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This field is not populated for tenant-level aggregation.
   * 
   * @example
   * null
   */
  projectName?: string;
  /**
   * @remarks
   * The compute volume of jobs within the statistical scope. For the unit, see totalCalculationUnit.
   * 
   * @example
   * 200
   */
  totalCalculation?: number;
  /**
   * @remarks
   * The conversion unit for the total compute volume.
   * 
   * @example
   * GB
   */
  totalCalculationUnit?: string;
  /**
   * @remarks
   * The compute resource usage consumed by jobs, in CU hours.
   * 
   * @example
   * 500
   */
  totalCostCu?: number;
  /**
   * @remarks
   * The number of job instances within the statistical scope.
   * 
   * @example
   * 100
   */
  totalInstanceCount?: number;
  static names(): { [key: string]: string } {
    return {
      calculationRate: 'calculationRate',
      costCuRate: 'costCuRate',
      cseTotalCalculation: 'cseTotalCalculation',
      cseTotalCalculationUnit: 'cseTotalCalculationUnit',
      ds: 'ds',
      effectedCalculation: 'effectedCalculation',
      effectedCalculationUnit: 'effectedCalculationUnit',
      effectedCostCu: 'effectedCostCu',
      effectedInstanceCount: 'effectedInstanceCount',
      projectName: 'projectName',
      totalCalculation: 'totalCalculation',
      totalCalculationUnit: 'totalCalculationUnit',
      totalCostCu: 'totalCostCu',
      totalInstanceCount: 'totalInstanceCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calculationRate: 'number',
      costCuRate: 'number',
      cseTotalCalculation: 'number',
      cseTotalCalculationUnit: 'string',
      ds: 'string',
      effectedCalculation: 'number',
      effectedCalculationUnit: 'string',
      effectedCostCu: 'number',
      effectedInstanceCount: 'number',
      projectName: 'string',
      totalCalculation: 'number',
      totalCalculationUnit: 'string',
      totalCostCu: 'number',
      totalInstanceCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMvRecommendationsUtilityResponseBody extends $dara.Model {
  /**
   * @remarks
   * The statistics on jobs and compute volume for materialized view recommendations.
   */
  data?: GetMvRecommendationsUtilityResponseBodyData;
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
      data: GetMvRecommendationsUtilityResponseBodyData,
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

