// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDiskPartsPart extends $dara.Model {
  canBlock?: boolean;
  device?: string;
  need?: boolean;
  path?: string;
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      canBlock: 'CanBlock',
      device: 'Device',
      need: 'Need',
      path: 'Path',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canBlock: 'boolean',
      device: 'string',
      need: 'boolean',
      path: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDiskParts extends $dara.Model {
  part?: DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDiskPartsPart[];
  static names(): { [key: string]: string } {
    return {
      part: 'Part',
    };
  }

  static types(): { [key: string]: any } {
    return {
      part: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDiskPartsPart },
    };
  }

  validate() {
    if(Array.isArray(this.part)) {
      $dara.Model.validateArray(this.part);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDisk extends $dara.Model {
  index?: number;
  parts?: DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDiskParts;
  path?: string;
  size?: number;
  static names(): { [key: string]: string } {
    return {
      index: 'Index',
      parts: 'Parts',
      path: 'Path',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      parts: DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDiskParts,
      path: 'string',
      size: 'number',
    };
  }

  validate() {
    if(this.parts && typeof (this.parts as any).validate === 'function') {
      (this.parts as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDataDisks extends $dara.Model {
  dataDisk?: DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDisk[];
  static names(): { [key: string]: string } {
    return {
      dataDisk: 'DataDisk',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDisk: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerDataDisksDataDisk },
    };
  }

  validate() {
    if(Array.isArray(this.dataDisk)) {
      $dara.Model.validateArray(this.dataDisk);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksDataDataPartsPart extends $dara.Model {
  canBlock?: boolean;
  path?: string;
  sizeBytes?: number;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      canBlock: 'CanBlock',
      path: 'Path',
      sizeBytes: 'SizeBytes',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canBlock: 'boolean',
      path: 'string',
      sizeBytes: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksDataDataParts extends $dara.Model {
  part?: DescribeSourceServersResponseBodySourceServersSourceServerDisksDataDataPartsPart[];
  static names(): { [key: string]: string } {
    return {
      part: 'Part',
    };
  }

  static types(): { [key: string]: any } {
    return {
      part: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerDisksDataDataPartsPart },
    };
  }

  validate() {
    if(Array.isArray(this.part)) {
      $dara.Model.validateArray(this.part);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksDataData extends $dara.Model {
  offset?: number;
  parts?: DescribeSourceServersResponseBodySourceServersSourceServerDisksDataDataParts;
  size?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'Offset',
      parts: 'Parts',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      parts: DescribeSourceServersResponseBodySourceServersSourceServerDisksDataDataParts,
      size: 'number',
    };
  }

  validate() {
    if(this.parts && typeof (this.parts as any).validate === 'function') {
      (this.parts as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksData extends $dara.Model {
  data?: DescribeSourceServersResponseBodySourceServersSourceServerDisksDataData[];
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerDisksDataData },
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksSystemPartsPart extends $dara.Model {
  canBlock?: boolean;
  path?: string;
  sizeBytes?: number;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      canBlock: 'CanBlock',
      path: 'Path',
      sizeBytes: 'SizeBytes',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canBlock: 'boolean',
      path: 'string',
      sizeBytes: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksSystemParts extends $dara.Model {
  part?: DescribeSourceServersResponseBodySourceServersSourceServerDisksSystemPartsPart[];
  static names(): { [key: string]: string } {
    return {
      part: 'Part',
    };
  }

  static types(): { [key: string]: any } {
    return {
      part: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerDisksSystemPartsPart },
    };
  }

  validate() {
    if(Array.isArray(this.part)) {
      $dara.Model.validateArray(this.part);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisksSystem extends $dara.Model {
  offset?: number;
  parts?: DescribeSourceServersResponseBodySourceServersSourceServerDisksSystemParts;
  size?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'Offset',
      parts: 'Parts',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      parts: DescribeSourceServersResponseBodySourceServersSourceServerDisksSystemParts,
      size: 'number',
    };
  }

  validate() {
    if(this.parts && typeof (this.parts as any).validate === 'function') {
      (this.parts as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerDisks extends $dara.Model {
  data?: DescribeSourceServersResponseBodySourceServersSourceServerDisksData;
  /**
   * **if can be null:**
   * false
   */
  system?: DescribeSourceServersResponseBodySourceServersSourceServerDisksSystem;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      system: 'System',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeSourceServersResponseBodySourceServersSourceServerDisksData,
      system: DescribeSourceServersResponseBodySourceServersSourceServerDisksSystem,
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.system && typeof (this.system as any).validate === 'function') {
      (this.system as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerSystemDiskPartsSystemDiskPart extends $dara.Model {
  canBlock?: boolean;
  device?: string;
  need?: boolean;
  path?: string;
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      canBlock: 'CanBlock',
      device: 'Device',
      need: 'Need',
      path: 'Path',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canBlock: 'boolean',
      device: 'string',
      need: 'boolean',
      path: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerSystemDiskParts extends $dara.Model {
  systemDiskPart?: DescribeSourceServersResponseBodySourceServersSourceServerSystemDiskPartsSystemDiskPart[];
  static names(): { [key: string]: string } {
    return {
      systemDiskPart: 'SystemDiskPart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      systemDiskPart: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerSystemDiskPartsSystemDiskPart },
    };
  }

  validate() {
    if(Array.isArray(this.systemDiskPart)) {
      $dara.Model.validateArray(this.systemDiskPart);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerTagsTag extends $dara.Model {
  key?: string;
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServerTags extends $dara.Model {
  tag?: DescribeSourceServersResponseBodySourceServersSourceServerTagsTag[];
  static names(): { [key: string]: string } {
    return {
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tag: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServerTagsTag },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServersSourceServer extends $dara.Model {
  agentVersion?: string;
  architecture?: string;
  creationTime?: string;
  dataDisks?: DescribeSourceServersResponseBodySourceServersSourceServerDataDisks;
  description?: string;
  /**
   * **if can be null:**
   * false
   */
  disks?: DescribeSourceServersResponseBodySourceServersSourceServerDisks;
  errorCode?: string;
  heartbeatRate?: number;
  jobId?: string;
  kernelLevel?: number;
  name?: string;
  platform?: string;
  replicationDriver?: string;
  resourceGroupId?: string;
  sourceId?: string;
  state?: string;
  statusInfo?: string;
  systemDiskParts?: DescribeSourceServersResponseBodySourceServersSourceServerSystemDiskParts;
  systemDiskSize?: number;
  systemInfo?: string;
  tags?: DescribeSourceServersResponseBodySourceServersSourceServerTags;
  workgroupId?: string;
  static names(): { [key: string]: string } {
    return {
      agentVersion: 'AgentVersion',
      architecture: 'Architecture',
      creationTime: 'CreationTime',
      dataDisks: 'DataDisks',
      description: 'Description',
      disks: 'Disks',
      errorCode: 'ErrorCode',
      heartbeatRate: 'HeartbeatRate',
      jobId: 'JobId',
      kernelLevel: 'KernelLevel',
      name: 'Name',
      platform: 'Platform',
      replicationDriver: 'ReplicationDriver',
      resourceGroupId: 'ResourceGroupId',
      sourceId: 'SourceId',
      state: 'State',
      statusInfo: 'StatusInfo',
      systemDiskParts: 'SystemDiskParts',
      systemDiskSize: 'SystemDiskSize',
      systemInfo: 'SystemInfo',
      tags: 'Tags',
      workgroupId: 'WorkgroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentVersion: 'string',
      architecture: 'string',
      creationTime: 'string',
      dataDisks: DescribeSourceServersResponseBodySourceServersSourceServerDataDisks,
      description: 'string',
      disks: DescribeSourceServersResponseBodySourceServersSourceServerDisks,
      errorCode: 'string',
      heartbeatRate: 'number',
      jobId: 'string',
      kernelLevel: 'number',
      name: 'string',
      platform: 'string',
      replicationDriver: 'string',
      resourceGroupId: 'string',
      sourceId: 'string',
      state: 'string',
      statusInfo: 'string',
      systemDiskParts: DescribeSourceServersResponseBodySourceServersSourceServerSystemDiskParts,
      systemDiskSize: 'number',
      systemInfo: 'string',
      tags: DescribeSourceServersResponseBodySourceServersSourceServerTags,
      workgroupId: 'string',
    };
  }

  validate() {
    if(this.dataDisks && typeof (this.dataDisks as any).validate === 'function') {
      (this.dataDisks as any).validate();
    }
    if(this.disks && typeof (this.disks as any).validate === 'function') {
      (this.disks as any).validate();
    }
    if(this.systemDiskParts && typeof (this.systemDiskParts as any).validate === 'function') {
      (this.systemDiskParts as any).validate();
    }
    if(this.tags && typeof (this.tags as any).validate === 'function') {
      (this.tags as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBodySourceServers extends $dara.Model {
  sourceServer?: DescribeSourceServersResponseBodySourceServersSourceServer[];
  static names(): { [key: string]: string } {
    return {
      sourceServer: 'SourceServer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceServer: { 'type': 'array', 'itemType': DescribeSourceServersResponseBodySourceServersSourceServer },
    };
  }

  validate() {
    if(Array.isArray(this.sourceServer)) {
      $dara.Model.validateArray(this.sourceServer);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSourceServersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number of the migration source list.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 410E6073-66D0-45D3-AB3E-4DC3F5E4****
   */
  requestId?: string;
  sourceServers?: DescribeSourceServersResponseBodySourceServers;
  /**
   * @remarks
   * The total number of migration sources.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      sourceServers: 'SourceServers',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      sourceServers: DescribeSourceServersResponseBodySourceServers,
      totalCount: 'number',
    };
  }

  validate() {
    if(this.sourceServers && typeof (this.sourceServers as any).validate === 'function') {
      (this.sourceServers as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

