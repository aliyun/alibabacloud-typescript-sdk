// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataDisk extends $dara.Model {
  /**
   * @remarks
   * The disk category. Valid values:
   * - cloud_efficiency: ultra disk.
   * - cloud_ssd: standard SSD.
   * - cloud_essd: ESSD.
   * - cloud: basic disk.
   * 
   * This parameter is required.
   * 
   * @example
   * cloud_essd
   */
  category?: string;
  /**
   * @remarks
   * The number of disks.
   * 
   * @example
   * 5
   */
  count?: number;
  /**
   * @remarks
   * The Settings for the performance level (PL) of the ESSD when it is used as a data cloud disk. Unlike a standard SSD, an ESSD allows you to specify different performance levels. Valid values:
   * - PL0: Up to 10,000 random read/write IOPS per disk.
   * - PL1: Up to 50,000 random read/write IOPS per disk.
   * - PL2: Up to 100,000 random read/write IOPS per disk.
   * - PL3: Up to 1,000,000 random read/write IOPS per disk.
   * 
   * Default value: PL1.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The disk size, in GB.
   * 
   * This parameter is required.
   * 
   * @example
   * 80
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      count: 'Count',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      count: 'number',
      performanceLevel: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

