// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStorageAccessPointsResponseBodyAccessPointsRootDirectory extends $dara.Model {
  /**
   * @remarks
   * The path of the root directory.
   * 
   * @example
   * /data
   */
  rootPath?: string;
  /**
   * @remarks
   * The status of the root directory. The original NAS value is preserved.
   * 
   * @example
   * Ready
   */
  rootPathStatus?: string;
  static names(): { [key: string]: string } {
    return {
      rootPath: 'RootPath',
      rootPathStatus: 'RootPathStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rootPath: 'string',
      rootPathStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListStorageAccessPointsResponseBodyAccessPointsTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * team
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * ml
   */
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

export class ListStorageAccessPointsResponseBodyAccessPoints extends $dara.Model {
  /**
   * @remarks
   * The access point ARN returned by NAS, which is the same as AccessPointArn.
   * 
   * @example
   * acs:nas:cn-hangzhou:1042612830144667:filesystem/bmcpfs-290tacda0jlotrqhssi:cpfsaccesspoint/ap-2hp2f5qo8qm4hhv5c
   */
  ARN?: string;
  /**
   * @remarks
   * The full ARN of the access point.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:nas:cn-hangzhou:1042612830144667:filesystem/bmcpfs-290tacda0jlotrqhssi:cpfsaccesspoint/ap-2hp2f5qo8qm4hhv5c
   */
  accessPointArn?: string;
  /**
   * @remarks
   * The access point ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ap-2hp2f5qo8qm4hhv5c
   */
  accessPointId?: string;
  /**
   * @remarks
   * Indicates whether the role has write permissions for the access point.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  canWrite?: boolean;
  /**
   * @remarks
   * The time when the NAS resource was created, in UTC ISO 8601 format.
   * 
   * @example
   * 2026-10-29T14:35:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the NAS access point, which is used as the display name of the access point.
   * 
   * @example
   * training-data
   */
  description?: string;
  /**
   * @remarks
   * The file system ID.
   * 
   * @example
   * bmcpfs-290tacda0jlotrqhssi
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The time when the NAS resource was modified, in UTC ISO 8601 format.
   * 
   * @example
   * 2026-10-29T14:35:01Z
   */
  modifyTime?: string;
  /**
   * @remarks
   * The region to which the access point belongs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The root directory information of the NAS resource.
   */
  rootDirectory?: ListStorageAccessPointsResponseBodyAccessPointsRootDirectory;
  /**
   * @remarks
   * The status of the NAS access point. The original value and case are preserved and are not changed based on CanWrite.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The list of NAS tags. This value can be null if NAS does not return tags.
   */
  tags?: ListStorageAccessPointsResponseBodyAccessPointsTags[];
  static names(): { [key: string]: string } {
    return {
      ARN: 'ARN',
      accessPointArn: 'AccessPointArn',
      accessPointId: 'AccessPointId',
      canWrite: 'CanWrite',
      createTime: 'CreateTime',
      description: 'Description',
      fileSystemId: 'FileSystemId',
      modifyTime: 'ModifyTime',
      regionId: 'RegionId',
      rootDirectory: 'RootDirectory',
      status: 'Status',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ARN: 'string',
      accessPointArn: 'string',
      accessPointId: 'string',
      canWrite: 'boolean',
      createTime: 'string',
      description: 'string',
      fileSystemId: 'string',
      modifyTime: 'string',
      regionId: 'string',
      rootDirectory: ListStorageAccessPointsResponseBodyAccessPointsRootDirectory,
      status: 'string',
      tags: { 'type': 'array', 'itemType': ListStorageAccessPointsResponseBodyAccessPointsTags },
    };
  }

  validate() {
    if(this.rootDirectory && typeof (this.rootDirectory as any).validate === 'function') {
      (this.rootDirectory as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListStorageAccessPointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access point options for the specified role in the target file system.
   * 
   * This parameter is required.
   */
  accessPoints?: ListStorageAccessPointsResponseBodyAccessPoints[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of items per page.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * This parameter is required.
   * 
   * @example
   * A323836B-5BC6-45A6-8048-60675C23D67E
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of access points that have mount permissions and match the keyword.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      accessPoints: 'AccessPoints',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPoints: { 'type': 'array', 'itemType': ListStorageAccessPointsResponseBodyAccessPoints },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.accessPoints)) {
      $dara.Model.validateArray(this.accessPoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

