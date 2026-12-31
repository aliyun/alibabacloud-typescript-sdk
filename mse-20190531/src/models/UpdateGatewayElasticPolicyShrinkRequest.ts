// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGatewayElasticPolicyShrinkRequest extends $dara.Model {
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
  enableScaleTimePolicyListShrink?: string;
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
  timePolicyListShrink?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      elastic: 'Elastic',
      elasticType: 'ElasticType',
      enableScaleTimePolicyListShrink: 'EnableScaleTimePolicyList',
      gatewayUniqueId: 'GatewayUniqueId',
      loadWarningThreshold: 'LoadWarningThreshold',
      maxReplica: 'MaxReplica',
      timePolicyListShrink: 'TimePolicyList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      elastic: 'boolean',
      elasticType: 'string',
      enableScaleTimePolicyListShrink: 'string',
      gatewayUniqueId: 'string',
      loadWarningThreshold: 'boolean',
      maxReplica: 'number',
      timePolicyListShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

