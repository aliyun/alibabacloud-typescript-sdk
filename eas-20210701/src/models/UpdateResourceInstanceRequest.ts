// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateResourceInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Updates the scheduling behavior of machine instances in a dedicated resource group. Valid values:
   * - Uncordon: Allows services to be scheduled to this instance.
   * - Cordon: Prevents services from being scheduled to this instance.
   * - Drain: Evicts service instances that are already scheduled to this instance.
   * - ResizeDisk: Expands the system cloud disk.
   * - UpgradeDiskPerformanceLevel: Upgrades the performance level (PL) of the system cloud disk.
   * 
   * This parameter is required.
   * 
   * @example
   * Cordon
   */
  action?: string;
  /**
   * @remarks
   * The performance level (PL) of the system cloud disk after the upgrade. This parameter takes effect only when Action is set to UpgradeDiskPerformanceLevel.
   * 
   * @example
   * PL2
   */
  newDiskPerformanceLevel?: string;
  /**
   * @remarks
   * The size of the system cloud disk after expansion. Unit: GiB. This parameter takes effect only when Action is set to ResizeDisk.
   * 
   * @example
   * 500
   */
  newDiskSize?: string;
  /**
   * @remarks
   * The reason for the operation. This parameter takes effect only when Action is set to Cordon or Drain.
   * 
   * @example
   * Node maintenance
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      newDiskPerformanceLevel: 'NewDiskPerformanceLevel',
      newDiskSize: 'NewDiskSize',
      reason: 'Reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      newDiskPerformanceLevel: 'string',
      newDiskSize: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

