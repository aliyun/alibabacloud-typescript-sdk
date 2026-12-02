// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryPriceV1RequestAgentNodeGroup extends $dara.Model {
  /**
   * @remarks
   * The number of compute units (CUs). A CU is the basic metering unit of the service. 1 CU = 1 vCPU + 4 GiB of memory.
   * 
   * @example
   * 2
   */
  cu?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPriceV1RequestBackendNodeGroups extends $dara.Model {
  /**
   * @remarks
   * The number of CUs. A CU is the basic metering unit of the service. 1 CU = 1 vCPU + 4 GiB of memory. If SpecType is set to the memory-enhanced instance family, 1 CU = 1 vCPU + 8 GiB of memory.
   * 
   * @example
   * 8
   */
  cu?: string;
  /**
   * @remarks
   * The number of disks.
   * 
   * @example
   * 1
   */
  diskNumber?: number;
  /**
   * @remarks
   * The disk type of the compute group. Set this parameter to essd for dual-disk KV compute groups.
   * 
   * @example
   * essd
   */
  diskType?: string;
  /**
   * @remarks
   * The instance type of the local SSD for the node group. This parameter is valid only when the instance is ECS-based and SpecType is set to localSSD or bigData.
   * 
   * @example
   * local_ssd_4_4xlarge
   */
  localStorageInstanceType?: string;
  /**
   * @remarks
   * The name of the compute group. Use default_warehouse for the first compute group, and use unique names for other compute groups.
   * 
   * @example
   * analytics
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 3
   */
  residentNodeNumber?: number;
  /**
   * @remarks
   * The specification type of the compute group. Valid values:
   * - standard: Standard Edition.
   * - localSSD: local SSD.
   * - bigData: large-capacity storage.
   * - ramEnhanced: memory-enhanced instance family.
   * - networkEnhanced: network-enhanced.
   * 
   * @example
   * standard
   */
  specType?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Valid values:
   * - pl0: up to 10,000 random read/write IOPS per disk.
   * - pl1: up to 50,000 random read/write IOPS per disk.
   * - pl2: up to 100,000 random read/write IOPS per disk.
   * - pl3: up to 1,000,000 random read/write IOPS per disk.
   * 
   * @example
   * pl1
   */
  storagePerformanceLevel?: string;
  /**
   * @remarks
   * The storage size. Unit: GiB.
   * 
   * @example
   * 100
   */
  storageSize?: number;
  /**
   * @remarks
   * The number of write-ahead log (WAL) disks per node in a dual-disk KV compute group. Specify this parameter only when the target version supports dual disks.
   * 
   * @example
   * 1
   */
  walDiskNumber?: number;
  /**
   * @remarks
   * The ESSD performance level of the WAL disks in a dual-disk KV compute group.
   * 
   * @example
   * PL1
   */
  walStoragePerformanceLevel?: string;
  /**
   * @remarks
   * The capacity of a single WAL disk in a dual-disk KV compute group. Unit: GiB.
   * 
   * @example
   * 50
   */
  walStorageSize?: number;
  /**
   * @remarks
   * The type of the new compute group. If this parameter is not specified, the pricing is calculated based on the GENERAL type. KV indicates a row-store compute group.
   * 
   * @example
   * KV
   */
  warehouseType?: string;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      diskNumber: 'diskNumber',
      diskType: 'diskType',
      localStorageInstanceType: 'localStorageInstanceType',
      nodeGroupName: 'nodeGroupName',
      residentNodeNumber: 'residentNodeNumber',
      specType: 'specType',
      storagePerformanceLevel: 'storagePerformanceLevel',
      storageSize: 'storageSize',
      walDiskNumber: 'walDiskNumber',
      walStoragePerformanceLevel: 'walStoragePerformanceLevel',
      walStorageSize: 'walStorageSize',
      warehouseType: 'warehouseType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'string',
      diskNumber: 'number',
      diskType: 'string',
      localStorageInstanceType: 'string',
      nodeGroupName: 'string',
      residentNodeNumber: 'number',
      specType: 'string',
      storagePerformanceLevel: 'string',
      storageSize: 'number',
      walDiskNumber: 'number',
      walStoragePerformanceLevel: 'string',
      walStorageSize: 'number',
      warehouseType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPriceV1RequestFrontendNodeGroups extends $dara.Model {
  /**
   * @remarks
   * The number of compute units (CUs). A CU is the basic metering unit of the service. 1 CU = 1 vCPU + 4 GiB of memory.
   * 
   * @example
   * 8
   */
  cu?: string;
  /**
   * @remarks
   * The number of disks.
   * 
   * @example
   * 1
   */
  diskNumber?: number;
  /**
   * @remarks
   * The instance type of the local SSD. You do not need to set this parameter for FE compute groups.
   * 
   * @example
   * null
   */
  localStorageInstanceType?: string;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 3
   */
  residentNodeNumber?: number;
  /**
   * @remarks
   * The specification type of the compute group. Only the standard type is supported.
   * 
   * @example
   * standard
   */
  specType?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Only pl1 is supported, which provides a maximum of 50,000 random read/write IOPS per disk.
   * 
   * @example
   * pl1
   */
  storagePerformanceLevel?: string;
  /**
   * @remarks
   * The storage size. Unit: GiB.
   * 
   * @example
   * 100
   */
  storageSize?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      diskNumber: 'diskNumber',
      localStorageInstanceType: 'localStorageInstanceType',
      residentNodeNumber: 'residentNodeNumber',
      specType: 'specType',
      storagePerformanceLevel: 'storagePerformanceLevel',
      storageSize: 'storageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'string',
      diskNumber: 'number',
      localStorageInstanceType: 'string',
      residentNodeNumber: 'number',
      specType: 'string',
      storagePerformanceLevel: 'string',
      storageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPriceV1RequestObserverNodeGroups extends $dara.Model {
  /**
   * @remarks
   * The number of compute units (CUs). A CU is the basic metering unit of the service. 1 CU = 1 vCPU + 4 GiB of memory.
   * 
   * @example
   * 8
   */
  cu?: string;
  /**
   * @remarks
   * The number of disks.
   * 
   * @example
   * 1
   */
  diskNumber?: number;
  /**
   * @remarks
   * The instance type of the local SSD. You do not need to set this parameter for Observer compute groups.
   * 
   * @example
   * null
   */
  localStorageInstanceType?: string;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 3
   */
  residentNodeNumber?: number;
  /**
   * @remarks
   * The specification type of the compute group. Only the standard type is supported.
   * 
   * @example
   * standard
   */
  specType?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Only pl1 is supported, which provides a maximum of 50,000 random read/write IOPS per disk.
   * 
   * @example
   * pl1
   */
  storagePerformanceLevel?: string;
  /**
   * @remarks
   * The storage size. Unit: GiB.
   * 
   * @example
   * 100
   */
  storageSize?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      diskNumber: 'diskNumber',
      localStorageInstanceType: 'localStorageInstanceType',
      residentNodeNumber: 'residentNodeNumber',
      specType: 'specType',
      storagePerformanceLevel: 'storagePerformanceLevel',
      storageSize: 'storageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'string',
      diskNumber: 'number',
      localStorageInstanceType: 'string',
      residentNodeNumber: 'number',
      specType: 'string',
      storagePerformanceLevel: 'string',
      storageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPriceV1Request extends $dara.Model {
  /**
   * @remarks
   * The agent compute group.
   */
  agentNodeGroup?: QueryPriceV1RequestAgentNodeGroup;
  /**
   * @remarks
   * The backend (BE) or compute node (CN) compute groups.
   */
  backendNodeGroups?: QueryPriceV1RequestBackendNodeGroups[];
  /**
   * @remarks
   * The subscription duration. This parameter is valid only when PayType is set to prePaid.
   * 
   * @example
   * 1
   */
  duration?: number;
  /**
   * @remarks
   * The frontend (FE) node groups.
   */
  frontendNodeGroups?: QueryPriceV1RequestFrontendNodeGroups[];
  /**
   * @remarks
   * The Observer compute groups.
   */
  observerNodeGroups?: QueryPriceV1RequestObserverNodeGroups[];
  /**
   * @remarks
   * The instance edition. Valid values:
   * <ul>
   * <li>trial: Trial Edition.</li>
   * <li>official: Standard Edition.</li>
   * </ul>
   * 
   * @example
   * official
   */
  packageType?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * <ol>
   * <li>prePaid: subscription.</li>
   * <li>postPaid: pay-as-you-go.</li>
   * </ol>
   * 
   * @example
   * prePaid
   */
  payType?: string;
  /**
   * @remarks
   * The unit of the subscription duration. Valid values:
   * <ul>
   * <li>Month</li>
   * <li>Year</li>
   * </ul>
   * This parameter is valid only when PayType is set to prePaid.
   * 
   * @example
   * Month
   */
  pricingCycle?: string;
  /**
   * @remarks
   * The ID of the coupon.
   * 
   * @example
   * youhuiquan_12378dfj6
   */
  promotionOptionNo?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The running mode of the cluster. Valid values:
   * <ul>
   * <li>shared_nothing: shared-nothing architecture.</li>
   * <li>shared_data: shared-data architecture.</li>
   * </ul>
   * 
   * @example
   * shared_data
   */
  runMode?: string;
  static names(): { [key: string]: string } {
    return {
      agentNodeGroup: 'AgentNodeGroup',
      backendNodeGroups: 'BackendNodeGroups',
      duration: 'Duration',
      frontendNodeGroups: 'FrontendNodeGroups',
      observerNodeGroups: 'ObserverNodeGroups',
      packageType: 'PackageType',
      payType: 'PayType',
      pricingCycle: 'PricingCycle',
      promotionOptionNo: 'PromotionOptionNo',
      regionId: 'RegionId',
      runMode: 'RunMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNodeGroup: QueryPriceV1RequestAgentNodeGroup,
      backendNodeGroups: { 'type': 'array', 'itemType': QueryPriceV1RequestBackendNodeGroups },
      duration: 'number',
      frontendNodeGroups: { 'type': 'array', 'itemType': QueryPriceV1RequestFrontendNodeGroups },
      observerNodeGroups: { 'type': 'array', 'itemType': QueryPriceV1RequestObserverNodeGroups },
      packageType: 'string',
      payType: 'string',
      pricingCycle: 'string',
      promotionOptionNo: 'string',
      regionId: 'string',
      runMode: 'string',
    };
  }

  validate() {
    if(this.agentNodeGroup && typeof (this.agentNodeGroup as any).validate === 'function') {
      (this.agentNodeGroup as any).validate();
    }
    if(Array.isArray(this.backendNodeGroups)) {
      $dara.Model.validateArray(this.backendNodeGroups);
    }
    if(Array.isArray(this.frontendNodeGroups)) {
      $dara.Model.validateArray(this.frontendNodeGroups);
    }
    if(Array.isArray(this.observerNodeGroups)) {
      $dara.Model.validateArray(this.observerNodeGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

