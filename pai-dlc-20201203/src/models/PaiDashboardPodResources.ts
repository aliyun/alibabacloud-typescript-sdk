// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardPodResources extends $dara.Model {
  /**
   * @remarks
   * Dashboard Pod 的 vCPU 数量
   * 
   * @example
   * 2
   */
  cpu?: number;
  /**
   * @remarks
   * Dashboard Pod 的 GPU 卡数，0 表示不申请 GPU
   * 
   * @example
   * 0
   */
  gpu?: number;
  /**
   * @remarks
   * Dashboard Pod 的内存（GiB）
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

