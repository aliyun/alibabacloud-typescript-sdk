// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardPodResources extends $dara.Model {
  /**
   * @remarks
   * The number of vCPUs for a Dashboard pod.
   * 
   * @example
   * 2
   */
  cpu?: number;
  /**
   * @remarks
   * The number of GPUs for a Dashboard pod. A value of 0 indicates that no GPU is requested.
   * 
   * @example
   * 0
   */
  gpu?: number;
  /**
   * @remarks
   * The memory in GiB for a Dashboard pod.
   * 
   * @example
   * 4
   */
  memoryGiB?: number;
  static names(): { [key: string]: string } {
    return {
      cpu: 'Cpu',
      gpu: 'Gpu',
      memoryGiB: 'MemoryGiB',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpu: 'number',
      gpu: 'number',
      memoryGiB: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

