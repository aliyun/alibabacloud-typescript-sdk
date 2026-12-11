// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GPUMetric } from "./Gpumetric";


export class NodeGPUMetric extends $dara.Model {
  /**
   * @remarks
   * The accelerator type.
   * 
   * @example
   * GPU
   */
  acceleratorType?: string;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 1
   */
  GPUCount?: number;
  /**
   * @remarks
   * The GPU metrics.
   */
  GPUMetrics?: GPUMetric[];
  /**
   * @remarks
   * The GPU type.
   * 
   * @example
   * V100
   */
  GPUType?: string;
  /**
   * @remarks
   * The hypernode name.
   * 
   * @example
   * lingjrev4snwupny-mggap81z7lkpz11q-hyper
   */
  hyperNodeName?: string;
  /**
   * @remarks
   * The hypernode specifications.
   * 
   * @example
   * ml.abc.def
   */
  hyperNodeType?: string;
  /**
   * @remarks
   * The memory utilization.
   * 
   * @example
   * 0
   */
  memoryUtil?: number;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * lingj19q90jp66nq-mg1a2kc92f9nn8yd-20
   */
  nodeId?: string;
  /**
   * @remarks
   * The node name.
   * 
   * @example
   * lingjrev4snwupny-mggap81z7lkpz11q-33
   */
  nodeName?: string;
  /**
   * @remarks
   * The node type.
   * 
   * @example
   * ecs.c8i.xlarge
   */
  nodeType?: string;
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
   * The total memory.
   * 
   * @example
   * 40
   */
  totalMemory?: number;
  /**
   * @remarks
   * The used memory.
   * 
   * @example
   * 0
   */
  usedMemory?: number;
  static names(): { [key: string]: string } {
    return {
      acceleratorType: 'AcceleratorType',
      GPUCount: 'GPUCount',
      GPUMetrics: 'GPUMetrics',
      GPUType: 'GPUType',
      hyperNodeName: 'HyperNodeName',
      hyperNodeType: 'HyperNodeType',
      memoryUtil: 'MemoryUtil',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      nodeType: 'NodeType',
      podNum: 'PodNum',
      totalMemory: 'TotalMemory',
      usedMemory: 'UsedMemory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceleratorType: 'string',
      GPUCount: 'number',
      GPUMetrics: { 'type': 'array', 'itemType': GPUMetric },
      GPUType: 'string',
      hyperNodeName: 'string',
      hyperNodeType: 'string',
      memoryUtil: 'number',
      nodeId: 'string',
      nodeName: 'string',
      nodeType: 'string',
      podNum: 'number',
      totalMemory: 'number',
      usedMemory: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.GPUMetrics)) {
      $dara.Model.validateArray(this.GPUMetrics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

