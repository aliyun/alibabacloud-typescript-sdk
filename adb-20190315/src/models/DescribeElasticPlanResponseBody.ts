// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeElasticPlanResponseBodyElasticPlanList extends $dara.Model {
  /**
   * @remarks
   * The number of nodes in the elastic plan.
   * 
   * - If ElasticPlanType is set to **worker**, this parameter is not returned or 0 is returned.
   * 
   * - If ElasticPlanType is set to **executorcombineworker** or **executor**, a value greater than 0 is returned.
   * 
   * @example
   * 0
   */
  elasticNodeNum?: number;
  /**
   * @remarks
   * The resource type of the elastic plan. Valid values:
   * 
   * - **worker**: Elastic I/O resources are scaled separately.
   * - **executor**: Compute resources are scaled separately.
   * - **executorcombineworker** (default): Compute and elastic I/O resources are scaled at the default ratio.
   * 
   * @example
   * worker
   */
  elasticPlanType?: string;
  /**
   * @remarks
   * The resource specifications supported for scale-out in the elastic plan. Valid values:
   * 
   * - 8 cores, 64 GB (default)
   * 
   * - 16 cores, 64 GB
   * 
   * - 32 cores, 64 GB
   * 
   * - 64 cores, 128 GB
   * 
   * - 12 cores, 96 GB
   * 
   * - 24 cores, 96 GB
   * 
   * - 52 cores, 86 GB
   * 
   * @example
   * 16 Core 64 GB
   */
  elasticPlanWorkerSpec?: string;
  /**
   * @remarks
   * Specifies whether the elastic plan is enabled. Valid values:
   * - **true** (default): The elastic plan is enabled.
   * - **false**: The elastic plan is disabled.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The end date of the elastic plan. This parameter is returned only when the end date of the elastic plan is specified. Format: yyyy-MM-dd.
   * 
   * @example
   * 2022-12-09
   */
  endDay?: string;
  /**
   * @remarks
   * The restoration time of the elastic plan. The interval between the restoration time and the scale-out time of the elastic plan cannot exceed 24 hours. Format: HH:mm:ss.
   * 
   * @example
   * 10:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The monthly execution cycle of the elastic plan. The value indicates the day of the month. Separate multiple days with commas (,).
   * 
   * @example
   * 1,15,25
   */
  monthlyRepeat?: string;
  /**
   * @remarks
   * The name of the elastic plan.
   * 
   * @example
   * realtime
   */
  planName?: string;
  /**
   * @remarks
   * The name of the resource group.
   * 
   * @example
   * USER_DEFAULT
   */
  resourcePoolName?: string;
  /**
   * @remarks
   * The start date of the elastic plan. This parameter is returned only when the start date of the elastic plan is specified. Format: yyyy-MM-dd.
   * 
   * @example
   * 2022-12-02
   */
  startDay?: string;
  /**
   * @remarks
   * The scale-out time of the elastic plan. Format: HH:mm:ss.
   * 
   * @example
   * 08:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The weekly execution cycle of the elastic plan. Valid values: 0 to 6, which indicate Sunday to Saturday. Separate multiple days with commas (,).
   * 
   * @example
   * 3,4,5,6
   */
  weeklyRepeat?: string;
  static names(): { [key: string]: string } {
    return {
      elasticNodeNum: 'ElasticNodeNum',
      elasticPlanType: 'ElasticPlanType',
      elasticPlanWorkerSpec: 'ElasticPlanWorkerSpec',
      enable: 'Enable',
      endDay: 'EndDay',
      endTime: 'EndTime',
      monthlyRepeat: 'MonthlyRepeat',
      planName: 'PlanName',
      resourcePoolName: 'ResourcePoolName',
      startDay: 'StartDay',
      startTime: 'StartTime',
      weeklyRepeat: 'WeeklyRepeat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elasticNodeNum: 'number',
      elasticPlanType: 'string',
      elasticPlanWorkerSpec: 'string',
      enable: 'boolean',
      endDay: 'string',
      endTime: 'string',
      monthlyRepeat: 'string',
      planName: 'string',
      resourcePoolName: 'string',
      startDay: 'string',
      startTime: 'string',
      weeklyRepeat: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeElasticPlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of elastic plans.
   */
  elasticPlanList?: DescribeElasticPlanResponseBodyElasticPlanList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      elasticPlanList: 'ElasticPlanList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elasticPlanList: { 'type': 'array', 'itemType': DescribeElasticPlanResponseBodyElasticPlanList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.elasticPlanList)) {
      $dara.Model.validateArray(this.elasticPlanList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

