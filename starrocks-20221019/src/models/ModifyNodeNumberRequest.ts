// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyNodeNumberRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether automatic payment is enabled for all products specified in the Products parameter.
   * - true: Enables automatic payment.
   * - false: Disables automatic payment.
   * 
   * @example
   * true
   * 
   * **if can be null:**
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c-b25e21e24388****
   */
  instanceId?: string;
  /**
   * @remarks
   * The compute group ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ng-3d5ce6454354****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The number of concurrent decommission tasks during the scale-in of shared-nothing BE nodes. Default value: 1.
   * 
   * @example
   * 1
   */
  parallelism?: number;
  /**
   * @remarks
   * The coupon ID.
   * 
   * @example
   * youhuiquan_promotion_option_id_for_blank
   */
  promotionOptionNo?: string;
  /**
   * @remarks
   * The target number of nodes.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  target?: number;
  /**
   * @remarks
   * The waiting period for running tasks to complete before dropping nodes during the scale-in of shared-data CN nodes.
   * 
   * @example
   * 60
   */
  terminationGracePeriodSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      instanceId: 'InstanceId',
      nodeGroupId: 'NodeGroupId',
      parallelism: 'Parallelism',
      promotionOptionNo: 'PromotionOptionNo',
      target: 'Target',
      terminationGracePeriodSeconds: 'TerminationGracePeriodSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      instanceId: 'string',
      nodeGroupId: 'string',
      parallelism: 'number',
      promotionOptionNo: 'string',
      target: 'number',
      terminationGracePeriodSeconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

