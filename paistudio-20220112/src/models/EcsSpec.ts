// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EcsSpec extends $dara.Model {
  /**
   * @remarks
   * The accelerator type.
   * 
   * @example
   * CPU
   */
  acceleratorType?: string;
  /**
   * @remarks
   * The number of CPU cores.
   * 
   * @example
   * 12
   */
  cpu?: number;
  /**
   * @remarks
   * The ECS image ID.
   * 
   * @example
   * m-bp1g7004ksh0oeuc****
   */
  ecsImageId?: string;
  /**
   * @remarks
   * The number of ERIs.
   * 
   * @example
   * 0
   */
  eriQuantity?: number;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 1
   */
  gpu?: number;
  /**
   * @remarks
   * The GPU compute unit specification.
   * 
   * @example
   * A100
   */
  gpuGUSpec?: string;
  /**
   * @remarks
   * The GPU memory size.
   * 
   * @example
   * 80
   */
  gpuMemory?: number;
  /**
   * @remarks
   * The GPU model.
   * 
   * @example
   * A100
   */
  gpuType?: string;
  /**
   * @remarks
   * The GPU type alias.
   * 
   * @example
   * A100
   */
  gpuTypeAlias?: string;
  /**
   * @remarks
   * The instance type.
   * 
   * @example
   * ml.gu7xf.8xlarge-gu108
   */
  instanceType?: string;
  /**
   * @remarks
   * The machine model.
   * 
   * @example
   * ml.gu7xf.8xlarge-gu108
   */
  machineModel?: string;
  /**
   * @remarks
   * The amount of memory resources.
   * 
   * @example
   * 92
   */
  memory?: number;
  /**
   * @remarks
   * The network mode.
   * 
   * @example
   * DPU
   */
  networkMode?: string;
  /**
   * @remarks
   * The planned number of CPU cores.
   * 
   * @example
   * 12
   */
  plannedCpu?: number;
  /**
   * @remarks
   * The planned memory size.
   * 
   * @example
   * 92
   */
  plannedMemory?: number;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * ECS
   */
  resourceType?: string;
  /**
   * @remarks
   * Specifies whether GPU sharing is supported.
   * 
   * @example
   * False
   */
  supportGPUShare?: boolean;
  /**
   * @remarks
   * Specifies whether RDMA is supported.
   * 
   * @example
   * False
   */
  supportRDMA?: boolean;
  /**
   * @remarks
   * Specifies whether the network card index can be set.
   * 
   * @example
   * False
   */
  supportSetNetworkCardIndex?: boolean;
  static names(): { [key: string]: string } {
    return {
      acceleratorType: 'AcceleratorType',
      cpu: 'Cpu',
      ecsImageId: 'EcsImageId',
      eriQuantity: 'EriQuantity',
      gpu: 'Gpu',
      gpuGUSpec: 'GpuGUSpec',
      gpuMemory: 'GpuMemory',
      gpuType: 'GpuType',
      gpuTypeAlias: 'GpuTypeAlias',
      instanceType: 'InstanceType',
      machineModel: 'MachineModel',
      memory: 'Memory',
      networkMode: 'NetworkMode',
      plannedCpu: 'PlannedCpu',
      plannedMemory: 'PlannedMemory',
      resourceType: 'ResourceType',
      supportGPUShare: 'SupportGPUShare',
      supportRDMA: 'SupportRDMA',
      supportSetNetworkCardIndex: 'SupportSetNetworkCardIndex',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceleratorType: 'string',
      cpu: 'number',
      ecsImageId: 'string',
      eriQuantity: 'number',
      gpu: 'number',
      gpuGUSpec: 'string',
      gpuMemory: 'number',
      gpuType: 'string',
      gpuTypeAlias: 'string',
      instanceType: 'string',
      machineModel: 'string',
      memory: 'number',
      networkMode: 'string',
      plannedCpu: 'number',
      plannedMemory: 'number',
      resourceType: 'string',
      supportGPUShare: 'boolean',
      supportRDMA: 'boolean',
      supportSetNetworkCardIndex: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

