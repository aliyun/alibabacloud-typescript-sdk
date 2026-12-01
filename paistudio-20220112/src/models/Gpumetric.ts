// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GPUMetric extends $dara.Model {
  /**
   * @remarks
   * The GPU index.
   * 
   * @example
   * 0
   */
  index?: number;
  /**
   * @remarks
   * The GPU model.
   * 
   * @example
   * NVIDIA V100
   */
  model?: string;
  /**
   * @remarks
   * The number of pods on the node.
   * 
   * @example
   * 1
   */
  podNum?: number;
  /**
   * @remarks
   * The GPU status. Valid values:
   * - 0: Abnormal.
   * - 1: Normal.
   * 
   * @example
   * 0
   */
  status?: number;
  /**
   * @remarks
   * The GPU utilization.
   * 
   * @example
   * 0
   */
  usageRate?: number;
  static names(): { [key: string]: string } {
    return {
      index: 'Index',
      model: 'Model',
      podNum: 'PodNum',
      status: 'Status',
      usageRate: 'UsageRate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      model: 'string',
      podNum: 'number',
      status: 'number',
      usageRate: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

