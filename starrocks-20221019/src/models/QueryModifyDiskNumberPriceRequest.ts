// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryModifyDiskNumberPriceRequest extends $dara.Model {
  /**
   * @remarks
   * The disk role for which you want to query the price in a dual-disk KV compute group. DATA indicates a data disk, and WAL indicates a write-ahead log (WAL) disk. Omit this parameter for a single-disk compute group.
   * 
   * @example
   * DATA
   */
  diskRole?: string;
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
   * youhuiquan_12378dfj6
   */
  promotionOptionNo?: string;
  /**
   * @remarks
   * The target number of nodes.
   * 
   * This parameter is required.
   * 
   * @example
   * 16
   */
  target?: number;
  static names(): { [key: string]: string } {
    return {
      diskRole: 'DiskRole',
      instanceId: 'InstanceId',
      nodeGroupId: 'NodeGroupId',
      promotionOptionNo: 'PromotionOptionNo',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskRole: 'string',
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

