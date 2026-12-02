// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDiskSizeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically pay for all products specified in the Products parameter.
   * - true: Enables automatic payment.
   * - false: Disables automatic payment.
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
   * The disk role to be adjusted for a dual-disk KV compute group. DATA indicates the data disk, and WAL indicates the write-ahead log (WAL) disk. Omit this parameter for a single-disk compute group.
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
   * false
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
   * 2345
   */
  promotionOptionNo?: string;
  /**
   * @remarks
   * The target disk size. Unit: GB.
   * 
   * This parameter is required.
   * 
   * @example
   * 500
   */
  target?: number;
  /**
   * @remarks
   * The target capacity of a single WAL disk when you expand both the data disk and the WAL disk of a dual-disk KV compute group at the same time. Unit: GiB. In this case, set DiskRole to DATA and specify Target as the target capacity of the data disk. Both target capacities must be greater than the current capacities.
   * 
   * @example
   * 100
   */
  walTarget?: number;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      diskRole: 'DiskRole',
      fastMode: 'FastMode',
      instanceId: 'InstanceId',
      nodeGroupId: 'NodeGroupId',
      promotionOptionNo: 'PromotionOptionNo',
      target: 'Target',
      walTarget: 'WalTarget',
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
      walTarget: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

