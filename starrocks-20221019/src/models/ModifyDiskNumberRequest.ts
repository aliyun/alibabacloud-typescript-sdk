// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDiskNumberRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically pay for all products specified in the Products parameter.
   * - true: Automatic payment.
   * - false: No automatic payment.
   * 
   * @example
   * false
   * 
   * **if can be null:**
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * The disk role to be adjusted for a dual-disk KV compute group. DATA indicates a data cloud disk, and WAL indicates a write-ahead log disk. Omit this parameter for a single-disk compute group.
   * 
   * @example
   * DATA
   */
  diskRole?: string;
  /**
   * @remarks
   * Specifies whether to restart in fast restart mode. Default value: false.
   * 
   * - true: Restarts the compute nodes in fast restart mode. The compute nodes are restarted in multiple batches. Nodes within a batch are restarted in parallel, and batches are executed sequentially.
   * - false: Restarts the compute nodes in rolling restart mode.
   * 
   * @example
   * true
   */
  fastMode?: boolean;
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
   * The coupon ID.
   * 
   * @example
   * youhuiquan_promotion_option_id_for_blank
   */
  promotionOptionNo?: string;
  /**
   * @remarks
   * The target number of disks.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  target?: number;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      diskRole: 'DiskRole',
      fastMode: 'FastMode',
      instanceId: 'InstanceId',
      nodeGroupId: 'NodeGroupId',
      promotionOptionNo: 'PromotionOptionNo',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      diskRole: 'string',
      fastMode: 'boolean',
      instanceId: 'string',
      nodeGroupId: 'string',
      promotionOptionNo: 'string',
      target: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

