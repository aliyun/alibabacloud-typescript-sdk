// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InstanceType extends $dara.Model {
  /**
   * @remarks
   * The CPU architecture. Valid values:
   * 
   * - X86: x86 architecture.
   * - ARM: ARM architecture.
   * 
   * @example
   * X86
   */
  cpuArchitecture?: string;
  /**
   * @remarks
   * The number of vCPU cores.
   * 
   * @example
   * 4
   */
  cpuCore?: number;
  /**
   * @remarks
   * The instance type category. Valid values:
   * - General-purpose: General-purpose.
   * - Compute-optimized: Compute-optimized.
   * - Memory-optimized: Memory-optimized.
   * - Big data: Big data.
   * - Local SSDs: Local SSD.
   * - High Clock Speed: High frequency.
   * - Enhanced: Enhanced.
   * - Shared: Shared.
   * - Compute-optimized with GPU: GPU computing.
   * - Visual Compute-optimized: Visual compute-optimized.
   * - Heterogeneous Service: Heterogeneous service.
   * - Compute-optimized with FPGA: FPGA-accelerated compute-optimized.
   * - Compute-optimized with NPU: NPU-accelerated compute-optimized.
   * - ECS Bare Metal: Elastic Compute Service Bare Metal Server.
   * - Super Computing Cluster: Super Computing Cluster.
   * 
   * @example
   * Compute-optimized
   */
  instanceCategory?: string;
  /**
   * @remarks
   * The ECS instance type. For more information, see ECS [instance families](https://help.aliyun.com/document_detail/25378.html).
   * 
   * @example
   * ecs.g6.large
   */
  instanceType?: string;
  /**
   * @remarks
   * The instance type family to which the instance type belongs. For valid values, see the ECS documentation [DescribeInstanceTypeFamilies](https://help.aliyun.com/document_detail/25621.html).
   * 
   * @example
   * ecs.g6
   */
  instanceTypeFamily?: string;
  /**
   * @remarks
   * The number of local disks attached to the instance.
   * 
   * @example
   * 8
   */
  localStorageAmount?: number;
  /**
   * @remarks
   * The capacity of a single local disk attached to the instance. Unit: GiB.
   * 
   * @example
   * 40
   */
  localStorageCapacity?: number;
  /**
   * @remarks
   * The modification type of the instance type compared to the original instance type. A value of UPGRADE indicates an upgrade, and a value of DOWNGRADE indicates a downgrade.
   * 
   * @example
   * UPGRADE
   */
  modifyType?: string;
  /**
   * @remarks
   * Specifies whether the instance type is I/O optimized. Valid values:
   * 
   * - true: I/O optimized.
   * - false: Not I/O optimized.
   * 
   * @example
   * true
   */
  optimized?: boolean;
  static names(): { [key: string]: string } {
    return {
      cpuArchitecture: 'CpuArchitecture',
      cpuCore: 'CpuCore',
      instanceCategory: 'InstanceCategory',
      instanceType: 'InstanceType',
      instanceTypeFamily: 'InstanceTypeFamily',
      localStorageAmount: 'LocalStorageAmount',
      localStorageCapacity: 'LocalStorageCapacity',
      modifyType: 'ModifyType',
      optimized: 'Optimized',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpuArchitecture: 'string',
      cpuCore: 'number',
      instanceCategory: 'string',
      instanceType: 'string',
      instanceTypeFamily: 'string',
      localStorageAmount: 'number',
      localStorageCapacity: 'number',
      modifyType: 'string',
      optimized: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

