// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDiskPartsPart extends $dara.Model {
  block?: boolean;
  device?: string;
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      device: 'Device',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
      device: 'string',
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDiskParts extends $dara.Model {
  part?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDiskPartsPart[];
  static names(): { [key: string]: string } {
    return {
      part: 'Part',
    };
  }

  static types(): { [key: string]: any } {
    return {
      part: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDiskPartsPart },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDisk extends $dara.Model {
  index?: number;
  parts?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDiskParts;
  size?: number;
  static names(): { [key: string]: string } {
    return {
      index: 'Index',
      parts: 'Parts',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      parts: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDiskParts,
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisks extends $dara.Model {
  dataDisk?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDisk[];
  static names(): { [key: string]: string } {
    return {
      dataDisk: 'DataDisk',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDisk: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisksDataDisk },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataDataPartsPart extends $dara.Model {
  block?: boolean;
  path?: string;
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      path: 'Path',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataDataParts extends $dara.Model {
  part?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataDataPartsPart[];
  static names(): { [key: string]: string } {
    return {
      part: 'Part',
    };
  }

  static types(): { [key: string]: any } {
    return {
      part: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataDataPartsPart },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataData extends $dara.Model {
  diskId?: string;
  LVM?: boolean;
  parts?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataDataParts;
  size?: number;
  static names(): { [key: string]: string } {
    return {
      diskId: 'DiskId',
      LVM: 'LVM',
      parts: 'Parts',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskId: 'string',
      LVM: 'boolean',
      parts: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataDataParts,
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksData extends $dara.Model {
  data?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataData[];
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksDataData },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystemPartsPart extends $dara.Model {
  block?: boolean;
  path?: string;
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      path: 'Path',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystemParts extends $dara.Model {
  part?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystemPartsPart[];
  static names(): { [key: string]: string } {
    return {
      part: 'Part',
    };
  }

  static types(): { [key: string]: any } {
    return {
      part: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystemPartsPart },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystem extends $dara.Model {
  diskId?: string;
  LVM?: boolean;
  parts?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystemParts;
  size?: number;
  static names(): { [key: string]: string } {
    return {
      diskId: 'DiskId',
      LVM: 'LVM',
      parts: 'Parts',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskId: 'string',
      LVM: 'boolean',
      parts: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystemParts,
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisks extends $dara.Model {
  data?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksData;
  system?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystem;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      system: 'System',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksData,
      system: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisksSystem,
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobLaunchCheckInstancesLaunchCheckInstance extends $dara.Model {
  /**
   * @example
   * i-xxxxxx14hsjdf
   */
  checkInstanceId?: string;
  /**
   * @example
   * Running
   */
  checkStatus?: string;
  /**
   * @example
   * 2026-09-01T00:00:01Z
   */
  checkTime?: string;
  /**
   * @example
   * {"error_code":"InternalError"}
   */
  errorInfo?: string;
  static names(): { [key: string]: string } {
    return {
      checkInstanceId: 'CheckInstanceId',
      checkStatus: 'CheckStatus',
      checkTime: 'CheckTime',
      errorInfo: 'ErrorInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkInstanceId: 'string',
      checkStatus: 'string',
      checkTime: 'string',
      errorInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobLaunchCheckInstances extends $dara.Model {
  launchCheckInstance?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobLaunchCheckInstancesLaunchCheckInstance[];
  static names(): { [key: string]: string } {
    return {
      launchCheckInstance: 'LaunchCheckInstance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      launchCheckInstance: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobLaunchCheckInstancesLaunchCheckInstance },
    };
  }

  validate() {
    if(Array.isArray(this.launchCheckInstance)) {
      $dara.Model.validateArray(this.launchCheckInstance);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobReplicationJobRunsReplicationJobRun extends $dara.Model {
  endTime?: string;
  imageId?: string;
  startTime?: string;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      imageId: 'ImageId',
      startTime: 'StartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      imageId: 'string',
      startTime: 'string',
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobReplicationJobRuns extends $dara.Model {
  replicationJobRun?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobReplicationJobRunsReplicationJobRun[];
  static names(): { [key: string]: string } {
    return {
      replicationJobRun: 'ReplicationJobRun',
    };
  }

  static types(): { [key: string]: any } {
    return {
      replicationJobRun: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobReplicationJobRunsReplicationJobRun },
    };
  }

  validate() {
    if(Array.isArray(this.replicationJobRun)) {
      $dara.Model.validateArray(this.replicationJobRun);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobSystemDiskPartsSystemDiskPart extends $dara.Model {
  block?: boolean;
  device?: string;
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      device: 'Device',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
      device: 'string',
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobSystemDiskParts extends $dara.Model {
  systemDiskPart?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobSystemDiskPartsSystemDiskPart[];
  static names(): { [key: string]: string } {
    return {
      systemDiskPart: 'SystemDiskPart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      systemDiskPart: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobSystemDiskPartsSystemDiskPart },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobTagsTag extends $dara.Model {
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobTags extends $dara.Model {
  tag?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobTagsTag[];
  static names(): { [key: string]: string } {
    return {
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tag: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobTagsTag },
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

export class DescribeReplicationJobsResponseBodyReplicationJobsReplicationJob extends $dara.Model {
  businessStatus?: string;
  containerNamespace?: string;
  containerRepository?: string;
  containerTag?: string;
  creationTime?: string;
  dataDisks?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisks;
  description?: string;
  disks?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisks;
  endTime?: string;
  errorCode?: string;
  frequency?: number;
  imageId?: string;
  imageName?: string;
  instanceId?: string;
  instanceRamRole?: string;
  instanceType?: string;
  jobId?: string;
  jobType?: number;
  launchCheckInstances?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobLaunchCheckInstances;
  launchTemplateId?: string;
  launchTemplateVersion?: string;
  licenseType?: string;
  maxNumberOfImageToKeep?: number;
  name?: string;
  netMode?: number;
  progress?: number;
  regionId?: string;
  replicationJobRuns?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobReplicationJobRuns;
  replicationParameters?: string;
  resourceGroupId?: string;
  runOnce?: boolean;
  scheduledStartTime?: string;
  sourceId?: string;
  startTime?: string;
  status?: string;
  statusInfo?: string;
  systemDiskParts?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobSystemDiskParts;
  systemDiskSize?: number;
  tags?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobTags;
  targetType?: string;
  transitionInstanceId?: string;
  vSwitchId?: string;
  validTime?: string;
  vpcId?: string;
  workgroupId?: string;
  static names(): { [key: string]: string } {
    return {
      businessStatus: 'BusinessStatus',
      containerNamespace: 'ContainerNamespace',
      containerRepository: 'ContainerRepository',
      containerTag: 'ContainerTag',
      creationTime: 'CreationTime',
      dataDisks: 'DataDisks',
      description: 'Description',
      disks: 'Disks',
      endTime: 'EndTime',
      errorCode: 'ErrorCode',
      frequency: 'Frequency',
      imageId: 'ImageId',
      imageName: 'ImageName',
      instanceId: 'InstanceId',
      instanceRamRole: 'InstanceRamRole',
      instanceType: 'InstanceType',
      jobId: 'JobId',
      jobType: 'JobType',
      launchCheckInstances: 'LaunchCheckInstances',
      launchTemplateId: 'LaunchTemplateId',
      launchTemplateVersion: 'LaunchTemplateVersion',
      licenseType: 'LicenseType',
      maxNumberOfImageToKeep: 'MaxNumberOfImageToKeep',
      name: 'Name',
      netMode: 'NetMode',
      progress: 'Progress',
      regionId: 'RegionId',
      replicationJobRuns: 'ReplicationJobRuns',
      replicationParameters: 'ReplicationParameters',
      resourceGroupId: 'ResourceGroupId',
      runOnce: 'RunOnce',
      scheduledStartTime: 'ScheduledStartTime',
      sourceId: 'SourceId',
      startTime: 'StartTime',
      status: 'Status',
      statusInfo: 'StatusInfo',
      systemDiskParts: 'SystemDiskParts',
      systemDiskSize: 'SystemDiskSize',
      tags: 'Tags',
      targetType: 'TargetType',
      transitionInstanceId: 'TransitionInstanceId',
      vSwitchId: 'VSwitchId',
      validTime: 'ValidTime',
      vpcId: 'VpcId',
      workgroupId: 'WorkgroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessStatus: 'string',
      containerNamespace: 'string',
      containerRepository: 'string',
      containerTag: 'string',
      creationTime: 'string',
      dataDisks: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDataDisks,
      description: 'string',
      disks: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobDisks,
      endTime: 'string',
      errorCode: 'string',
      frequency: 'number',
      imageId: 'string',
      imageName: 'string',
      instanceId: 'string',
      instanceRamRole: 'string',
      instanceType: 'string',
      jobId: 'string',
      jobType: 'number',
      launchCheckInstances: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobLaunchCheckInstances,
      launchTemplateId: 'string',
      launchTemplateVersion: 'string',
      licenseType: 'string',
      maxNumberOfImageToKeep: 'number',
      name: 'string',
      netMode: 'number',
      progress: 'number',
      regionId: 'string',
      replicationJobRuns: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobReplicationJobRuns,
      replicationParameters: 'string',
      resourceGroupId: 'string',
      runOnce: 'boolean',
      scheduledStartTime: 'string',
      sourceId: 'string',
      startTime: 'string',
      status: 'string',
      statusInfo: 'string',
      systemDiskParts: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobSystemDiskParts,
      systemDiskSize: 'number',
      tags: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJobTags,
      targetType: 'string',
      transitionInstanceId: 'string',
      vSwitchId: 'string',
      validTime: 'string',
      vpcId: 'string',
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
    if(this.launchCheckInstances && typeof (this.launchCheckInstances as any).validate === 'function') {
      (this.launchCheckInstances as any).validate();
    }
    if(this.replicationJobRuns && typeof (this.replicationJobRuns as any).validate === 'function') {
      (this.replicationJobRuns as any).validate();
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

export class DescribeReplicationJobsResponseBodyReplicationJobs extends $dara.Model {
  replicationJob?: DescribeReplicationJobsResponseBodyReplicationJobsReplicationJob[];
  static names(): { [key: string]: string } {
    return {
      replicationJob: 'ReplicationJob',
    };
  }

  static types(): { [key: string]: any } {
    return {
      replicationJob: { 'type': 'array', 'itemType': DescribeReplicationJobsResponseBodyReplicationJobsReplicationJob },
    };
  }

  validate() {
    if(Array.isArray(this.replicationJob)) {
      $dara.Model.validateArray(this.replicationJob);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeReplicationJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number of the migration task list.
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
  replicationJobs?: DescribeReplicationJobsResponseBodyReplicationJobs;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 6E1187E8-843A-4850-B97E-2F17F00D48F7
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of migration jobs.
   * 
   * @example
   * 5
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      replicationJobs: 'ReplicationJobs',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      replicationJobs: DescribeReplicationJobsResponseBodyReplicationJobs,
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.replicationJobs && typeof (this.replicationJobs as any).validate === 'function') {
      (this.replicationJobs as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

