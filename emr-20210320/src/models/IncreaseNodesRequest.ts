// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ApplicationConfig } from "./ApplicationConfig";
import { Promotion } from "./Promotion";


export class IncreaseNodesRequest extends $dara.Model {
  /**
   * @remarks
   * The application configurations. The value of N (the number of array elements) ranges from 1 to 1000.
   * 
   * @example
   * [{"ApplicationName":"HDFS","ConfigFileName":"hdfs-site.xml","ConfigItemKey":"dfs.namenode.checkpoint.period","ConfigItemValue":"3600s"}]
   */
  applicationConfigs?: ApplicationConfig[];
  /**
   * @remarks
   * Specifies whether to enable automatic payment for the order involved in this scale-out operation. This parameter takes effect only when the PaymentType parameter of the node group is set to Subscription. Valid values:
   * - true: Enables automatic payment for the order involved in this operation.
   * - false: Disables automatic payment for the order involved in this operation.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  autoPayOrder?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the nodes added in this scale-out operation. Default value: false. Valid values:
   * - true: Enables auto-renewal.
   * - false: Disables auto-renewal.
   * 
   * @example
   * false
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c-b933c5aac8fe****
   */
  clusterId?: string;
  /**
   * @remarks
   * The number of nodes. The number of incremental nodes for this scale-out operation. Valid values: 1 to 500.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  increaseNodeCount?: number;
  /**
   * @remarks
   * The minimum number of nodes accepted for this scale-out operation. Valid values: 1 to 500.
   * 
   * - If this parameter is specified and the ECS inventory is less than the value of IncreaseNodeCount, the scale-out process attempts to create the number of nodes specified by MinIncreaseNodeCount, and the process status is displayed as partially successful PARTIAL_COMPLETED.
   * - If this parameter is not specified and the ECS inventory is less than the value of IncreaseNodeCount, the scale-out process fails and the status is displayed as failed FAILED.
   * 
   * @example
   * 1
   */
  minIncreaseNodeCount?: number;
  /**
   * @remarks
   * The node group ID. The target node group to scale out.
   * 
   * This parameter is required.
   * 
   * @example
   * ng-869471354ecd****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The payment duration. When the PaymentDurationUnit parameter is set to Month, valid values are 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 24, 36, 48, and 60.
   * 
   * @example
   * 12
   */
  paymentDuration?: number;
  /**
   * @remarks
   * The unit of the payment duration. Valid values:
   * - Month: Month.
   * 
   * @example
   * Month
   */
  paymentDurationUnit?: string;
  /**
   * @remarks
   * The list of coupons.
   */
  promotions?: Promotion[];
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      applicationConfigs: 'ApplicationConfigs',
      autoPayOrder: 'AutoPayOrder',
      autoRenew: 'AutoRenew',
      clusterId: 'ClusterId',
      increaseNodeCount: 'IncreaseNodeCount',
      minIncreaseNodeCount: 'MinIncreaseNodeCount',
      nodeGroupId: 'NodeGroupId',
      paymentDuration: 'PaymentDuration',
      paymentDurationUnit: 'PaymentDurationUnit',
      promotions: 'Promotions',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationConfigs: { 'type': 'array', 'itemType': ApplicationConfig },
      autoPayOrder: 'boolean',
      autoRenew: 'boolean',
      clusterId: 'string',
      increaseNodeCount: 'number',
      minIncreaseNodeCount: 'number',
      nodeGroupId: 'string',
      paymentDuration: 'number',
      paymentDurationUnit: 'string',
      promotions: { 'type': 'array', 'itemType': Promotion },
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.applicationConfigs)) {
      $dara.Model.validateArray(this.applicationConfigs);
    }
    if(Array.isArray(this.promotions)) {
      $dara.Model.validateArray(this.promotions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

