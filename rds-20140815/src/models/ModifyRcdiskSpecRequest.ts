// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyRCDiskSpecRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * - **true** (default): Automatic payment is enabled. Make sure that your account balance is sufficient.
   * - **false**: Only an order is generated and no payment is made.
   * 
   * > If the balance of your payment method is insufficient, you can set the AutoPay parameter to false to generate an unpaid order. Then, you can log on to the ApsaraDB RDS console to complete the payment.
   * >
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * The new category of the cloud disk. Valid values:
   * - **cloud_essd** (default): ESSD.
   * - **cloud_auto**: ESSD AutoPL cloud disk.
   * - **cloud_ssd**: standard SSD.
   * 
   * @example
   * cloud_essd
   */
  diskCategory?: string;
  /**
   * @remarks
   * The ID of the cloud disk.
   * 
   * @example
   * rcd-wz9f3peueu5npsl****
   */
  diskId?: string;
  /**
   * @remarks
   * Specifies whether to perform a precheck before the specification change. Valid values:
   * * **true**: A precheck is performed, but the specification change is not executed. The precheck checks items such as request parameters, request format, service limits, and inventory.
   * * **false** (default): A normal request is sent, and the specification change is executed immediately after the precheck succeeds.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The new performance level (PL) of the ESSD. Valid values:
   * 
   * - **PL1** (default): A single disk delivers up to 50,000 random read/write IOPS.
   * 
   * - **PL2**: A single disk delivers up to 100,000 random read/write IOPS.
   * 
   * - **PL3**: A single disk delivers up to 1,000,000 random read/write IOPS.
   * 
   * @example
   * PL2
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      diskCategory: 'DiskCategory',
      diskId: 'DiskId',
      dryRun: 'DryRun',
      performanceLevel: 'PerformanceLevel',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      diskCategory: 'string',
      diskId: 'string',
      dryRun: 'boolean',
      performanceLevel: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

