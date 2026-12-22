// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SystemDisk extends $dara.Model {
  /**
   * @remarks
   * The disk category. Valid values:
   * - cloud_efficiency: Ultra disk.
   * - cloud_ssd: Standard SSD.
   * - cloud_essd: ESSD.
   * - cloud: Basic disk.
   * 
   * This parameter is required.
   * 
   * @example
   * cloud_essd
   */
  category?: string;
  /**
   * @remarks
   * The number of system cloud disks per node. Default value: 1.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The settings for the performance level (PL) when an ESSD is used as the system cloud disk. Valid values:
   * - PL0: A single disk delivers up to 10,000 random read/write IOPS.
   * - PL1 (default): A single disk delivers up to 50,000 random read/write IOPS.
   * - PL2: A single disk delivers up to 100,000 random read/write IOPS.
   * - PL3: A single disk delivers up to 1,000,000 random read/write IOPS.
   * 
   * Default value: PL1.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the disk. Unit: GB.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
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

