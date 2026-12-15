// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInstanceTypesRequest extends $dara.Model {
  /**
   * @remarks
   * The list of advanced instance type features to return.
   */
  additionalAttributes?: string[];
  /**
   * @remarks
   * The CPU architecture. Valid values:
   * - X86
   * - ARM
   * 
   * @example
   * X86
   */
  cpuArchitecture?: string;
  /**
   * @remarks
   * The array of CPU architectures to query. Array length: 1 to 2.
   */
  cpuArchitectures?: string[];
  /**
   * @remarks
   * The GPU type.
   * > Fuzzy match is supported. For example, if the GPU type of an instance type is NVIDIA V100, you can enter NVIDIA to query the information of the instance type.
   * 
   * @example
   * NVIDIA V100
   */
  GPUSpec?: string;
  /**
   * @remarks
   * The GPU types to query. Array length: 1 to 10.
   */
  gpuSpecs?: string[];
  /**
   * @remarks
   * The array of instance type categorizations to query. Array length: 1 to 10.
   */
  instanceCategories?: string[];
  /**
   * @remarks
   * The instance type categorization. Valid values:
   * 
   * - General-purpose: General-purpose.
   * - Compute-optimized: Compute-optimized.
   * - Memory-optimized: Memory-optimized.
   * - Big data: Big data.
   * - Local SSDs: Local SSDs.
   * - High Clock Speed: High clock speed.
   * - Enhanced: Enhanced.
   * - Shared: Shared.
   * - Compute-optimized with GPU: GPU computing.
   * - Visual Compute-optimized: Visual compute-optimized.
   * - Heterogeneous Service: Heterogeneous service.
   * - Compute-optimized with FPGA: FPGA-accelerated compute-optimized.
   * - Compute-optimized with NPU: NPU-accelerated compute-optimized.
   * - ECS Bare Metal: ECS Bare Metal server.
   * - Super Computing Cluster: Super Computing Cluster (SCC).
   * - High Performance Compute: High-performance compute-optimized.
   * 
   * @example
   * Big data
   */
  instanceCategory?: string;
  /**
   * @remarks
   * The instance family level. Valid values:
   * - EntryLevel: entry-level (shared).
   * - EnterpriseLevel: enterprise-level.
   * - CreditEntryLevel: credit entry-level.
   * 
   * @example
   * EntryLevel
   */
  instanceFamilyLevel?: string;
  /**
   * @remarks
   * The instance family array to query. Array length: 1 to 10.
   */
  instanceTypeFamilies?: string[];
  /**
   * @remarks
   * The instance family to which the instance type belongs. For valid values, see [DescribeInstanceTypeFamilies](https://help.aliyun.com/document_detail/25621.html).
   * 
   * For more information about instance families, see [Instance families](https://help.aliyun.com/document_detail/25378.html).
   * 
   * @example
   * ecs.g6
   */
  instanceTypeFamily?: string;
  /**
   * @remarks
   * The specified instance types. Array length: 1 to 10. If you do not specify this parameter, the information of all instance types is queried by default.
   * 
   * @example
   * ["ecs.g6.large"]
   */
  instanceTypes?: string[];
  /**
   * @remarks
   * The array of local disk categories to query. Array length: 1 to 2.
   */
  localStorageCategories?: string[];
  /**
   * @remarks
   * The local disk category. For more information, see [Local disks](~~63138#section_n2w_8yc_5u1~~). Valid values:
   * 
   * - local_hdd_pro: SATA HDD local disks equipped with the d1ne and d1 instance family.
   * - local_ssd_pro: NVMe SSD local disks equipped with instance family such as i2, i2g, i1, ga1, and gn5.
   * 
   * @example
   * local_ssd_pro
   */
  localStorageCategory?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Maximum value: 1600.
   * 
   * Default value: 1600.
   * 
   * @example
   * 10
   * 
   * **if can be null:**
   * false
   */
  maxResults?: number;
  /**
   * @remarks
   * The maximum number of vCPUs expected when you query instance types. Valid values: positive integers.
   * 
   * > If the number of vCPUs of an instance type is greater than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 10
   */
  maximumCpuCoreCount?: number;
  /**
   * @remarks
   * The maximum clock speed expected when you query instance types.
   * 
   * > If the clock speed of an instance type is greater than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 3.2
   */
  maximumCpuSpeedFrequency?: number;
  /**
   * @remarks
   * The maximum turbo frequency expected when you query instance types.
   * 
   * > If the turbo frequency of an instance type is greater than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 4.1
   */
  maximumCpuTurboFrequency?: number;
  /**
   * @remarks
   * The maximum number of GPUs expected when you query instance types. Valid values: positive integers.
   * 
   * > If the number of GPUs of an instance type is greater than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 10
   */
  maximumGPUAmount?: number;
  /**
   * @remarks
   * The maximum memory size expected when you query instance types. Unit: GiB.
   * 
   * > If the memory size of an instance type is greater than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 60
   */
  maximumMemorySize?: number;
  /**
   * @remarks
   * The minimum baseline vCPU computing performance (sum of all vCPUs) of burstable instances t5 and t6 expected when you query instance types.
   * 
   * > If the baseline vCPU computing performance (sum of all vCPUs) of a burstable instance t5 or t6 is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 12
   */
  minimumBaselineCredit?: number;
  /**
   * @remarks
   * The minimum number of vCPUs expected when you query instance types. Valid values: positive integers.
   * 
   * > If the number of vCPUs of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 2
   */
  minimumCpuCoreCount?: number;
  /**
   * @remarks
   * The minimum clock speed expected when you query instance types.
   * 
   * > If the clock speed of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 2.5
   */
  minimumCpuSpeedFrequency?: number;
  /**
   * @remarks
   * The minimum turbo frequency expected when you query instance types.
   * 
   * > If the turbo frequency of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 3.2
   */
  minimumCpuTurboFrequency?: number;
  /**
   * @remarks
   * The minimum upper limit on the number of cloud disks that can be attached expected when you query instance types.
   * 
   * > If the upper limit on the number of cloud disks that can be attached to an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 4
   */
  minimumDiskQuantity?: number;
  /**
   * @remarks
   * The minimum upper limit on the number of IPv6 addresses per Elastic Network Interface (ENI) expected when you query instance types.
   * 
   * > If the upper limit on the number of IPv6 addresses per Elastic Network Interface (ENI) of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 2
   */
  minimumEniIpv6AddressQuantity?: number;
  /**
   * @remarks
   * The minimum upper limit on the number of IPv4 addresses per Elastic Network Interface (ENI) expected when you query instance types.
   * 
   * > If the upper limit on the number of IPv4 addresses per Elastic Network Interface (ENI) of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 2
   */
  minimumEniPrivateIpAddressQuantity?: number;
  /**
   * @remarks
   * The minimum upper limit on the number of Elastic Network Interface (ENI) that can be attached expected when you query instance types.
   * 
   * > If the upper limit on the number of Elastic Network Interface (ENI) that can be attached to an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 4
   */
  minimumEniQuantity?: number;
  /**
   * @remarks
   * The minimum number of Elastic RDMA Interface (ERI) expected when you query instance types.
   * 
   * > If the number of Elastic RDMA Interface (ERI) of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 0
   */
  minimumEriQuantity?: number;
  /**
   * @remarks
   * The minimum number of GPUs expected when you query instance types. Valid values: positive integers.
   * 
   * > If the number of GPUs of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 3
   */
  minimumGPUAmount?: number;
  /**
   * @remarks
   * The minimum initial vCPU credits of burstable instances t5 and t6 expected when you query instance types.
   * 
   * > If the initial vCPU credits of a burstable instance t5 or t6 is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 12
   */
  minimumInitialCredit?: number;
  /**
   * @remarks
   * The minimum inbound internal bandwidth limit expected when you query instance types. Unit: Kbit/s.
   * 
   * > If the inbound internal bandwidth limit of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 12288
   */
  minimumInstanceBandwidthRx?: number;
  /**
   * @remarks
   * The minimum outbound internal bandwidth limit expected when you query instance types. Unit: Kbit/s.
   * 
   * > If the outbound internal bandwidth limit of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 12288
   */
  minimumInstanceBandwidthTx?: number;
  /**
   * @remarks
   * The minimum inbound internal packet forwarding rate expected when you query instance types. Unit: pps.
   * 
   * > If the inbound internal packet forwarding rate of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 15
   */
  minimumInstancePpsRx?: number;
  /**
   * @remarks
   * The minimum outbound internal packet forwarding rate expected when you query instance types. Unit: pps.
   * 
   * > If the outbound internal packet forwarding rate of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 15
   */
  minimumInstancePpsTx?: number;
  /**
   * @remarks
   * The minimum number of local disks attached to the instance expected when you query instance types.
   * 
   * > If the number of local disks attached to an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 4
   */
  minimumLocalStorageAmount?: number;
  /**
   * @remarks
   * The capacity of a single local disk attached to the instance. Unit: GiB.
   * 
   * @example
   * 40
   */
  minimumLocalStorageCapacity?: number;
  /**
   * @remarks
   * The minimum memory size expected when you query instance types. Unit: GiB.
   * 
   * > If the memory size of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 20
   */
  minimumMemorySize?: number;
  /**
   * @remarks
   * The minimum number of default queues for the primary ENI expected when you query instance types.
   * 
   * > If the number of default queues for the primary ENI of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 8
   */
  minimumPrimaryEniQueueNumber?: number;
  /**
   * @remarks
   * The minimum upper limit on the number of queue pairs (QPs) per Elastic RDMA Interface (ERI) expected when you query instance types.
   * 
   * > If the upper limit on the number of QPs per ERI of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 8
   */
  minimumQueuePairNumber?: number;
  /**
   * @remarks
   * The minimum number of default queues for the secondary Elastic Network Interface (ENI) expected when you query instance types.
   * 
   * > If the number of default queues for the secondary Elastic Network Interface (ENI) of an instance type is less than the specified value, the system does not return the information of the instance type.
   * 
   * @example
   * 4
   */
  minimumSecondaryEniQueueNumber?: number;
  /**
   * @remarks
   * The query token. The value is the NextToken value returned from the previous call to this operation. You do not need to specify this parameter for the first call.
   * 
   * @example
   * e71d8a535bd9cc11
   * 
   * **if can be null:**
   * true
   */
  nextToken?: string;
  /**
   * @remarks
   * Specifies whether the cloud disks attached to the instance type support NVMe. Valid values:
   * 
   * - required: Supported. This value indicates that cloud disks are attached over NVMe.
   * - unsupported: Not supported. This value indicates that cloud disks are not attached over NVMe.
   * 
   * @example
   * required
   */
  nvmeSupport?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The processor model.
   * > Fuzzy match is supported. For example, if the processor model of an instance type is Intel Xeon(Ice Lake) Platinum 8369B, you can enter Intel to query the information of the instance type.
   * 
   * @example
   * Intel Xeon(Ice Lake) Platinum 8369B
   */
  physicalProcessorModel?: string;
  /**
   * @remarks
   * The array of physical processor models to query. Array length: 1 to 10.
   */
  physicalProcessorModels?: string[];
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      additionalAttributes: 'AdditionalAttributes',
      cpuArchitecture: 'CpuArchitecture',
      cpuArchitectures: 'CpuArchitectures',
      GPUSpec: 'GPUSpec',
      gpuSpecs: 'GpuSpecs',
      instanceCategories: 'InstanceCategories',
      instanceCategory: 'InstanceCategory',
      instanceFamilyLevel: 'InstanceFamilyLevel',
      instanceTypeFamilies: 'InstanceTypeFamilies',
      instanceTypeFamily: 'InstanceTypeFamily',
      instanceTypes: 'InstanceTypes',
      localStorageCategories: 'LocalStorageCategories',
      localStorageCategory: 'LocalStorageCategory',
      maxResults: 'MaxResults',
      maximumCpuCoreCount: 'MaximumCpuCoreCount',
      maximumCpuSpeedFrequency: 'MaximumCpuSpeedFrequency',
      maximumCpuTurboFrequency: 'MaximumCpuTurboFrequency',
      maximumGPUAmount: 'MaximumGPUAmount',
      maximumMemorySize: 'MaximumMemorySize',
      minimumBaselineCredit: 'MinimumBaselineCredit',
      minimumCpuCoreCount: 'MinimumCpuCoreCount',
      minimumCpuSpeedFrequency: 'MinimumCpuSpeedFrequency',
      minimumCpuTurboFrequency: 'MinimumCpuTurboFrequency',
      minimumDiskQuantity: 'MinimumDiskQuantity',
      minimumEniIpv6AddressQuantity: 'MinimumEniIpv6AddressQuantity',
      minimumEniPrivateIpAddressQuantity: 'MinimumEniPrivateIpAddressQuantity',
      minimumEniQuantity: 'MinimumEniQuantity',
      minimumEriQuantity: 'MinimumEriQuantity',
      minimumGPUAmount: 'MinimumGPUAmount',
      minimumInitialCredit: 'MinimumInitialCredit',
      minimumInstanceBandwidthRx: 'MinimumInstanceBandwidthRx',
      minimumInstanceBandwidthTx: 'MinimumInstanceBandwidthTx',
      minimumInstancePpsRx: 'MinimumInstancePpsRx',
      minimumInstancePpsTx: 'MinimumInstancePpsTx',
      minimumLocalStorageAmount: 'MinimumLocalStorageAmount',
      minimumLocalStorageCapacity: 'MinimumLocalStorageCapacity',
      minimumMemorySize: 'MinimumMemorySize',
      minimumPrimaryEniQueueNumber: 'MinimumPrimaryEniQueueNumber',
      minimumQueuePairNumber: 'MinimumQueuePairNumber',
      minimumSecondaryEniQueueNumber: 'MinimumSecondaryEniQueueNumber',
      nextToken: 'NextToken',
      nvmeSupport: 'NvmeSupport',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      physicalProcessorModel: 'PhysicalProcessorModel',
      physicalProcessorModels: 'PhysicalProcessorModels',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      additionalAttributes: { 'type': 'array', 'itemType': 'string' },
      cpuArchitecture: 'string',
      cpuArchitectures: { 'type': 'array', 'itemType': 'string' },
      GPUSpec: 'string',
      gpuSpecs: { 'type': 'array', 'itemType': 'string' },
      instanceCategories: { 'type': 'array', 'itemType': 'string' },
      instanceCategory: 'string',
      instanceFamilyLevel: 'string',
      instanceTypeFamilies: { 'type': 'array', 'itemType': 'string' },
      instanceTypeFamily: 'string',
      instanceTypes: { 'type': 'array', 'itemType': 'string' },
      localStorageCategories: { 'type': 'array', 'itemType': 'string' },
      localStorageCategory: 'string',
      maxResults: 'number',
      maximumCpuCoreCount: 'number',
      maximumCpuSpeedFrequency: 'number',
      maximumCpuTurboFrequency: 'number',
      maximumGPUAmount: 'number',
      maximumMemorySize: 'number',
      minimumBaselineCredit: 'number',
      minimumCpuCoreCount: 'number',
      minimumCpuSpeedFrequency: 'number',
      minimumCpuTurboFrequency: 'number',
      minimumDiskQuantity: 'number',
      minimumEniIpv6AddressQuantity: 'number',
      minimumEniPrivateIpAddressQuantity: 'number',
      minimumEniQuantity: 'number',
      minimumEriQuantity: 'number',
      minimumGPUAmount: 'number',
      minimumInitialCredit: 'number',
      minimumInstanceBandwidthRx: 'number',
      minimumInstanceBandwidthTx: 'number',
      minimumInstancePpsRx: 'number',
      minimumInstancePpsTx: 'number',
      minimumLocalStorageAmount: 'number',
      minimumLocalStorageCapacity: 'number',
      minimumMemorySize: 'number',
      minimumPrimaryEniQueueNumber: 'number',
      minimumQueuePairNumber: 'number',
      minimumSecondaryEniQueueNumber: 'number',
      nextToken: 'string',
      nvmeSupport: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      physicalProcessorModel: 'string',
      physicalProcessorModels: { 'type': 'array', 'itemType': 'string' },
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.additionalAttributes)) {
      $dara.Model.validateArray(this.additionalAttributes);
    }
    if(Array.isArray(this.cpuArchitectures)) {
      $dara.Model.validateArray(this.cpuArchitectures);
    }
    if(Array.isArray(this.gpuSpecs)) {
      $dara.Model.validateArray(this.gpuSpecs);
    }
    if(Array.isArray(this.instanceCategories)) {
      $dara.Model.validateArray(this.instanceCategories);
    }
    if(Array.isArray(this.instanceTypeFamilies)) {
      $dara.Model.validateArray(this.instanceTypeFamilies);
    }
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    if(Array.isArray(this.localStorageCategories)) {
      $dara.Model.validateArray(this.localStorageCategories);
    }
    if(Array.isArray(this.physicalProcessorModels)) {
      $dara.Model.validateArray(this.physicalProcessorModels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

