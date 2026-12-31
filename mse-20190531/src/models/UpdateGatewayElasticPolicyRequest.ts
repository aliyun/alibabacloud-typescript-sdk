// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGatewayElasticPolicyRequestEnableScaleTimePolicyList extends $dara.Model {
  /**
   * @remarks
   * The end time for allowed automatic scale-in, based on UTC+8. The format is HH:mm in the 24-hour clock system. If the end time is earlier than the start time, it indicates that the period ends on the next day.
   * 
   * @example
   * 06:00
   */
  endTime?: string;
  /**
   * @remarks
   * The start time for allowed automatic scale-in, based on UTC+8. The format is HH:mm in the 24-hour clock system.
   * 
   * @example
   * 01:00
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateGatewayElasticPolicyRequestTimePolicyList extends $dara.Model {
  /**
   * @remarks
   * The target total number of nodes for the gateway during the time period, including fixed nodes. The value must be greater than the number of fixed nodes. The default upper limit is twice the number of fixed nodes. For example, if the gateway has 10 fixed nodes, setting this parameter to 20 indicates that 10 elastic nodes are added.
   * 
   * @example
   * 20
   */
  desiredReplica?: number;
  /**
   * @remarks
   * The end time for scheduled scale-out, based on UTC+8. The format is HH:mm in the 24-hour clock system. If the end time is earlier than the start time, it indicates that the period ends on the next day. After the time period ends, the gateway is scaled in to the fixed number of nodes.
   * 
   * @example
   * 14:00
   */
  endTime?: string;
  /**
   * @remarks
   * The start time for scheduled scale-out, based on UTC+8. The format is HH:mm in the 24-hour clock system.
   * 
   * @example
   * 11:00
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      desiredReplica: 'DesiredReplica',
      endTime: 'EndTime',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desiredReplica: 'number',
      endTime: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateGatewayElasticPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the response. A value of zh indicates Chinese, and a value of en indicates English. Default value: zh.
   * 
   * @example
   * zh
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * Specifies whether to enable auto scaling. This parameter is required. A value of true indicates that auto scaling is enabled or the policy is updated. A value of false indicates shutdown. After auto scaling is disabled, no automatic release is performed on existing elastic nodes, and they continue to incur charges.
   * 
   * @example
   * true
   */
  elastic?: boolean;
  /**
   * @remarks
   * The scaling method. This parameter is required when auto scaling is enabled. CronHPA indicates time-based scaling, and AutoHPA indicates load-based scaling.
   * 
   * @example
   * CronHPA
   */
  elasticType?: string;
  /**
   * @remarks
   * The time periods during which automatic scale-in is allowed daily. This parameter is required when you use AutoHPA. You can configure 1 to 3 non-overlapping time periods, which cannot cover the entire day. Automatic scale-out is still allowed outside these time periods.
   */
  enableScaleTimePolicyList?: UpdateGatewayElasticPolicyRequestEnableScaleTimePolicyList[];
  /**
   * @remarks
   * The unique ID of the target gateway. This parameter is required. You can view the ID in the cloud-native gateway list in the MSE console.
   * 
   * @example
   * gw-1a2b3c4d5e6f****
   */
  gatewayUniqueId?: string;
  /**
   * @remarks
   * Specifies the load watermark for scaling when you use AutoHPA. A value of true indicates that the warning watermark is used. A value of false indicates that the safe watermark is used.
   * 
   * @example
   * false
   */
  loadWarningThreshold?: boolean;
  /**
   * @remarks
   * The maximum total number of nodes for the gateway when scaling based on load watermarks, including fixed nodes. This parameter is required when you use AutoHPA. The value must be greater than the number of fixed nodes. The default upper limit is twice the number of fixed nodes.
   * 
   * @example
   * 20
   */
  maxReplica?: number;
  /**
   * @remarks
   * The scheduled scaling policy executed daily based on UTC+8. This parameter is required when you use CronHPA. You can configure Settings for 1 to 3 time periods. Each period must be at least 2 hours long and can span across days. Time periods cannot overlap, and the start and end times cannot be duplicated. Commit the complete list of time periods when you update the policy.
   */
  timePolicyList?: UpdateGatewayElasticPolicyRequestTimePolicyList[];
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      elastic: 'Elastic',
      elasticType: 'ElasticType',
      enableScaleTimePolicyList: 'EnableScaleTimePolicyList',
      gatewayUniqueId: 'GatewayUniqueId',
      loadWarningThreshold: 'LoadWarningThreshold',
      maxReplica: 'MaxReplica',
      timePolicyList: 'TimePolicyList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      elastic: 'boolean',
      elasticType: 'string',
      enableScaleTimePolicyList: { 'type': 'array', 'itemType': UpdateGatewayElasticPolicyRequestEnableScaleTimePolicyList },
      gatewayUniqueId: 'string',
      loadWarningThreshold: 'boolean',
      maxReplica: 'number',
      timePolicyList: { 'type': 'array', 'itemType': UpdateGatewayElasticPolicyRequestTimePolicyList },
    };
  }

  validate() {
    if(Array.isArray(this.enableScaleTimePolicyList)) {
      $dara.Model.validateArray(this.enableScaleTimePolicyList);
    }
    if(Array.isArray(this.timePolicyList)) {
      $dara.Model.validateArray(this.timePolicyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

