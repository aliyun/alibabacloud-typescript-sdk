// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedFlexibleResourceSupportedElasticIOResource extends $dara.Model {
  /**
   * @remarks
   * The maximum value.
   * 
   * @example
   * 200
   */
  maxCount?: string;
  /**
   * @remarks
   * The minimum value.
   * 
   * @example
   * 0
   */
  minCount?: string;
  /**
   * @remarks
   * The step size.
   * 
   * @example
   * 1
   */
  step?: string;
  static names(): { [key: string]: string } {
    return {
      maxCount: 'MaxCount',
      minCount: 'MinCount',
      step: 'Step',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxCount: 'string',
      minCount: 'string',
      step: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedFlexibleResource extends $dara.Model {
  /**
   * @remarks
   * The disk type. Valid values:
   * - **hdd**: hard disk drive
   * - **ssd**: solid state disk
   * 
   * @example
   * hdd
   */
  storageType?: string;
  /**
   * @remarks
   * The supported compute resources.
   */
  supportedComputeResource?: string[];
  /**
   * @remarks
   * The supported elastic I/O resources.
   */
  supportedElasticIOResource?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedFlexibleResourceSupportedElasticIOResource;
  /**
   * @remarks
   * The supported storage resources.
   */
  supportedStorageResource?: string[];
  static names(): { [key: string]: string } {
    return {
      storageType: 'StorageType',
      supportedComputeResource: 'SupportedComputeResource',
      supportedElasticIOResource: 'SupportedElasticIOResource',
      supportedStorageResource: 'SupportedStorageResource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      storageType: 'string',
      supportedComputeResource: { 'type': 'array', 'itemType': 'string' },
      supportedElasticIOResource: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedFlexibleResourceSupportedElasticIOResource,
      supportedStorageResource: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportedComputeResource)) {
      $dara.Model.validateArray(this.supportedComputeResource);
    }
    if(this.supportedElasticIOResource && typeof (this.supportedElasticIOResource as any).validate === 'function') {
      (this.supportedElasticIOResource as any).validate();
    }
    if(Array.isArray(this.supportedStorageResource)) {
      $dara.Model.validateArray(this.supportedStorageResource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedExecutorListNodeCount extends $dara.Model {
  /**
   * @remarks
   * Not applicable.
   * 
   * @example
   * None
   */
  maxCount?: string;
  /**
   * @remarks
   * Not applicable.
   * 
   * @example
   * None
   */
  minCount?: string;
  /**
   * @remarks
   * Not applicable.
   * 
   * @example
   * None
   */
  step?: string;
  static names(): { [key: string]: string } {
    return {
      maxCount: 'MaxCount',
      minCount: 'MinCount',
      step: 'Step',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxCount: 'string',
      minCount: 'string',
      step: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedExecutorList extends $dara.Model {
  /**
   * @remarks
   * The details of the node count.
   */
  nodeCount?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedExecutorListNodeCount;
  static names(): { [key: string]: string } {
    return {
      nodeCount: 'NodeCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeCount: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedExecutorListNodeCount,
    };
  }

  validate() {
    if(this.nodeCount && typeof (this.nodeCount as any).validate === 'function') {
      (this.nodeCount as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedNodeCountListNodeCount extends $dara.Model {
  /**
   * @remarks
   * The maximum value.
   * 
   * @example
   * 200
   */
  maxCount?: string;
  /**
   * @remarks
   * The minimum value.
   * 
   * @example
   * 1
   */
  minCount?: string;
  /**
   * @remarks
   * The step size.
   * 
   * @example
   * 1
   */
  step?: string;
  static names(): { [key: string]: string } {
    return {
      maxCount: 'MaxCount',
      minCount: 'MinCount',
      step: 'Step',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxCount: 'string',
      minCount: 'string',
      step: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedNodeCountList extends $dara.Model {
  /**
   * @remarks
   * The supported number of nodes.
   */
  nodeCount?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedNodeCountListNodeCount;
  /**
   * @remarks
   * The supported storage size. Unit: GB.
   */
  storageSize?: string[];
  static names(): { [key: string]: string } {
    return {
      nodeCount: 'NodeCount',
      storageSize: 'StorageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeCount: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedNodeCountListNodeCount,
      storageSize: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.nodeCount && typeof (this.nodeCount as any).validate === 'function') {
      (this.nodeCount as any).validate();
    }
    if(Array.isArray(this.storageSize)) {
      $dara.Model.validateArray(this.storageSize);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassList extends $dara.Model {
  /**
   * @remarks
   * The supported instance type.
   * 
   * @example
   * C32
   */
  instanceClass?: string;
  /**
   * @remarks
   * Not applicable.
   */
  supportedExecutorList?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedExecutorList[];
  /**
   * @remarks
   * The supported number of compute nodes.
   */
  supportedNodeCountList?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedNodeCountList[];
  /**
   * @remarks
   * The description of the instance type.
   * 
   * @example
   * C32
   */
  tips?: string;
  static names(): { [key: string]: string } {
    return {
      instanceClass: 'InstanceClass',
      supportedExecutorList: 'SupportedExecutorList',
      supportedNodeCountList: 'SupportedNodeCountList',
      tips: 'Tips',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceClass: 'string',
      supportedExecutorList: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedExecutorList },
      supportedNodeCountList: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassListSupportedNodeCountList },
      tips: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedExecutorList)) {
      $dara.Model.validateArray(this.supportedExecutorList);
    }
    if(Array.isArray(this.supportedNodeCountList)) {
      $dara.Model.validateArray(this.supportedNodeCountList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialList extends $dara.Model {
  /**
   * @remarks
   * The supported edition. Valid values:
   * - **basic**: basic edition
   * - **cluster**: cluster edition
   * - **mixed_storage**: cluster edition (new version)
   * 
   * @example
   * mixed_storage
   */
  serial?: string;
  /**
   * @remarks
   * The list of resources supported in elastic mode.
   */
  supportedFlexibleResource?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedFlexibleResource[];
  /**
   * @remarks
   * The list of resources supported in reserved mode.
   */
  supportedInstanceClassList?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassList[];
  static names(): { [key: string]: string } {
    return {
      serial: 'Serial',
      supportedFlexibleResource: 'SupportedFlexibleResource',
      supportedInstanceClassList: 'SupportedInstanceClassList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serial: 'string',
      supportedFlexibleResource: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedFlexibleResource },
      supportedInstanceClassList: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialListSupportedInstanceClassList },
    };
  }

  validate() {
    if(Array.isArray(this.supportedFlexibleResource)) {
      $dara.Model.validateArray(this.supportedFlexibleResource);
    }
    if(Array.isArray(this.supportedInstanceClassList)) {
      $dara.Model.validateArray(this.supportedInstanceClassList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneListSupportedMode extends $dara.Model {
  /**
   * @remarks
   * The supported mode. Valid values:
   * - **flexible**: elastic mode
   * - **reserver**: reserved mode
   * 
   * @example
   * flexible
   */
  mode?: string;
  /**
   * @remarks
   * The list of supported editions.
   */
  supportedSerialList?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialList[];
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      supportedSerialList: 'SupportedSerialList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      supportedSerialList: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneListSupportedModeSupportedSerialList },
    };
  }

  validate() {
    if(Array.isArray(this.supportedSerialList)) {
      $dara.Model.validateArray(this.supportedSerialList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBodyAvailableZoneList extends $dara.Model {
  /**
   * @remarks
   * Not applicable.
   */
  supportedComputeResource?: string[];
  /**
   * @remarks
   * The list of supported modes.
   */
  supportedMode?: DescribeAvailableResourceResponseBodyAvailableZoneListSupportedMode[];
  /**
   * @remarks
   * Not applicable.
   */
  supportedStorageResource?: string[];
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  /**
   * @remarks
   * The zone name.
   * 
   * @example
   * Hangzhou Zone A
   */
  zoneName?: string;
  static names(): { [key: string]: string } {
    return {
      supportedComputeResource: 'SupportedComputeResource',
      supportedMode: 'SupportedMode',
      supportedStorageResource: 'SupportedStorageResource',
      zoneId: 'ZoneId',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      supportedComputeResource: { 'type': 'array', 'itemType': 'string' },
      supportedMode: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneListSupportedMode },
      supportedStorageResource: { 'type': 'array', 'itemType': 'string' },
      zoneId: 'string',
      zoneName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedComputeResource)) {
      $dara.Model.validateArray(this.supportedComputeResource);
    }
    if(Array.isArray(this.supportedMode)) {
      $dara.Model.validateArray(this.supportedMode);
    }
    if(Array.isArray(this.supportedStorageResource)) {
      $dara.Model.validateArray(this.supportedStorageResource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAvailableResourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of supported zones.
   */
  availableZoneList?: DescribeAvailableResourceResponseBodyAvailableZoneList[];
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
   * The request ID.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      availableZoneList: 'AvailableZoneList',
      regionId: 'RegionId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableZoneList: { 'type': 'array', 'itemType': DescribeAvailableResourceResponseBodyAvailableZoneList },
      regionId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.availableZoneList)) {
      $dara.Model.validateArray(this.availableZoneList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

