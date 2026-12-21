// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListKVCacheStoreAttachInfoResponseBodyAttachInfos extends $dara.Model {
  /**
   * @remarks
   * The time of the last mount operation. The time follows the ISO 8601 standard. If the instance is not mounted, null is returned.
   * 
   * @example
   * 2026-06-20T08:30:00Z
   */
  attachedAt?: string;
  /**
   * @remarks
   * The capacity of the file system. Unit: GiB.
   * 
   * @example
   * 100
   */
  capacity?: number;
  /**
   * @remarks
   * The NVMe controller SN. This parameter is returned only when protocol is set to nvme.
   * 
   * @example
   * kvaaaaaaaaaaaaaaaa
   */
  controlSn?: string;
  /**
   * @remarks
   * The compute-side instance ID.
   * 
   * @example
   * i-0jl0vy0d9yxlp4bqkxgi
   */
  instanceId?: string;
  /**
   * @remarks
   * KVCacheStore KvcsId
   * 
   * @example
   * kvcs-xxxxx
   */
  kvcsId?: string;
  /**
   * @remarks
   * The ID of the file system-level mount point.
   * 
   * @example
   * mp-xxxxx
   */
  mountPointId?: string;
  /**
   * @remarks
   * The NGUID of the NVMe channel device. This parameter is returned only when protocol is set to nvme.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  nguid?: string;
  /**
   * @remarks
   * The access channel protocol. Valid values: vsc and nvme.
   * 
   * @example
   * nvme
   */
  protocol?: string;
  /**
   * @remarks
   * The region where the instance is deployed.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The mount status. Valid values: Attaching, Attached, and Detaching. The record is deleted and not returned after the unmount operation is completed.
   * 
   * @example
   * Attached
   */
  status?: string;
  /**
   * @remarks
   * The instance type. Valid value: kvcs.
   * 
   * @example
   * preview
   */
  type?: string;
  /**
   * @remarks
   * The compute-side VSC ID.
   * 
   * @example
   * vsc-001
   */
  vscId?: string;
  /**
   * @remarks
   * The zone where the instance is deployed.
   * 
   * @example
   * cn-hangzhou-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      attachedAt: 'AttachedAt',
      capacity: 'Capacity',
      controlSn: 'ControlSn',
      instanceId: 'InstanceId',
      kvcsId: 'KvcsId',
      mountPointId: 'MountPointId',
      nguid: 'Nguid',
      protocol: 'Protocol',
      regionId: 'RegionId',
      status: 'Status',
      type: 'Type',
      vscId: 'VscId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachedAt: 'string',
      capacity: 'number',
      controlSn: 'string',
      instanceId: 'string',
      kvcsId: 'string',
      mountPointId: 'string',
      nguid: 'string',
      protocol: 'string',
      regionId: 'string',
      status: 'string',
      type: 'string',
      vscId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListKVCacheStoreAttachInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of mount information.
   */
  attachInfos?: ListKVCacheStoreAttachInfoResponseBodyAttachInfos[];
  /**
   * @remarks
   * The query token. This token is used to query the next batch of data.
   * 
   * @example
   * AAAAARbaCuN6hiD08qrLdwJ9Fh3NUkN7qf+fcWj7joK8M6tU
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number.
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
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID. This ID is returned regardless of whether the call is successful.
   * 
   * @example
   * B127704C-ECB1-5B0A-AA9C-8F394A6F179F
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries returned for paging.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      attachInfos: 'AttachInfos',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachInfos: { 'type': 'array', 'itemType': ListKVCacheStoreAttachInfoResponseBodyAttachInfos },
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.attachInfos)) {
      $dara.Model.validateArray(this.attachInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

