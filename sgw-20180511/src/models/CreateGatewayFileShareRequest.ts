// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateGatewayFileShareRequestBucketInfos extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * oss-cn-hangzhou.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * test-aliyun
   */
  name?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * test1
   */
  pathPrefix?: string;
  static names(): { [key: string]: string } {
    return {
      endpoint: 'Endpoint',
      name: 'Name',
      pathPrefix: 'PathPrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
      name: 'string',
      pathPrefix: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateGatewayFileShareRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether Windows access-based enumeration (ABE) is enabled for the file share over the SMB protocol. This feature takes effect only when the WindowsAcl parameter is set to true. Valid values:
   * 
   * - false (default): no
   * - true: yes
   * 
   * > This parameter is supported by gateways of version 1.0.45 or later.
   * 
   * @example
   * false
   */
  accessBasedEnumeration?: boolean;
  /**
   * @remarks
   * The maximum upload speed of the file share. Unit: MB/s. Valid values: 0 to 1280. Default value: 0, which indicates no limit.
   * > If the maximum write speed is limited, the maximum upload speed cannot be less than the maximum write speed.
   * 
   * @example
   * 1234
   */
  backendLimit?: number;
  /**
   * @remarks
   * The virtual mount IP address bound to the share. This parameter is used only for high-availability gateways.
   * 
   * @example
   * 192.168.0.10
   */
  bindIPAddr?: string;
  /**
   * @remarks
   * Specifies whether the file share is browsable over the SMB protocol, which means whether it can be discovered in Network Neighborhood. Valid values:
   * 
   * - true (default): yes
   * 
   * - false: no
   * 
   * > 
   * > - This parameter is invalid for the NFS protocol.
   * 
   * @example
   * true
   */
  browsable?: boolean;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   */
  bucketInfos?: CreateGatewayFileShareRequestBucketInfos[];
  /**
   * @remarks
   * Specifies whether to enable multi-bucket aggregation. A value of false indicates that multi-bucket aggregation is disabled.
   * 
   * @example
   * false
   */
  bucketStub?: boolean;
  /**
   * @remarks
   * Specifies whether to read data directly from OSS. Valid values:
   * 
   * - true: yes
   * 
   * - false (default): no
   * 
   * @example
   * false
   */
  bypassCacheRead?: boolean;
  /**
   * @remarks
   * The cache mode of the file share. Valid values:
   * 
   * - Cache: cache mode
   * 
   * - Sync: replication mode
   * 
   * @example
   * Cache
   */
  cacheMode?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * xxxxx
   */
  clientSideCmk?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * false
   */
  clientSideEncryption?: boolean;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * false
   */
  directIO?: boolean;
  /**
   * @remarks
   * The maximum download speed of the file share. Unit: MB/s. Valid values: 0 to 1280. A value of 0 indicates no limit.
   * >- This parameter can be configured only in replication mode when file data download is enabled. - This parameter takes effect only when reverse synchronization is enabled for the file share or the file share is added to an express synchronization group. - This parameter is supported by gateways of version 1.3.0 or later.
   * 
   * @example
   * 0
   */
  downloadLimit?: number;
  /**
   * @remarks
   * Specifies whether upload optimization is enabled for the file share. This feature is suitable for scenarios where data is used for pure backup to the cloud. Valid values:
   * 
   * - false (default): no
   * - true: yes
   * 
   * > This parameter is supported by gateways of version 1.0.39 or later.
   * 
   * @example
   * false
   */
  fastReclaim?: boolean;
  /**
   * @remarks
   * The maximum write speed of the file share. Unit: MB/s. Valid values: 0 to 1280. Default value: 0, which indicates no limit.
   * 
   * @example
   * 1234
   */
  frontendLimit?: number;
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq***
   */
  gatewayId?: string;
  /**
   * @remarks
   * Specifies whether delete operations are ignored for the file share. If this feature is enabled, deleting a file on the gateway does not delete the corresponding file in OSS. Valid values:
   * 
   * - false (default): no
   * - true: yes
   * 
   * > This parameter is supported by gateways of version 1.0.40 or later.
   * 
   * @example
   * false
   */
  ignoreDelete?: boolean;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. Do not set this parameter.
   * 
   * @example
   * false
   */
  inPlace?: boolean;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * 0
   */
  kmsRotatePeriod?: number;
  /**
   * @remarks
   * The synchronization latency, which is the delay for synchronizing data from the local cache of the gateway to OSS. Unit: seconds. Valid values: 5 to 120. Default value: 5.
   * > This parameter is supported by gateways of version 1.0.40 or later.
   * 
   * @example
   * 5
   */
  lagPeriod?: number;
  /**
   * @remarks
   * The internal device name of the cache disk used by the file share. You can call the DescribeGatewayCaches operation to obtain the device name.
   * 
   * This parameter is required.
   * 
   * @example
   * /dev/vdb
   */
  localFilePath?: string;
  /**
   * @remarks
   * The name of the file share. The name must be 1 to 255 characters in length and can contain uppercase and lowercase letters, digits, periods (.), underscores (_), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * alex***
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether NFS v4 optimization is enabled for the file share over the NFS protocol to improve the efficiency of mounting and uploading. Valid values:
   * 
   * - false (default): no
   * 
   * - true: yes
   * 
   * > After this feature is enabled, mounting over NFS v3 is not supported. This parameter is supported by gateways of version 1.2.0 or later.
   * 
   * @example
   * false
   */
  nfsV4Optimization?: boolean;
  /**
   * @remarks
   * The name of the OSS bucket that corresponds to the file share.
   * 
   * >
   * > - File shares do not support OSS buckets of the Cold Archive storage class or OSS buckets that have the back-to-origin feature enabled.
   * > - If the multi-bucket aggregation feature is enabled, separate multiple bucket names with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * testbucket
   */
  ossBucketName?: string;
  /**
   * @remarks
   * The region where the OSS bucket that corresponds to the file share is located.
   * > 
   * > - If the gateway version is 2.0.0 or later and this parameter is correctly specified, the gateway uses the OSS v4 signature algorithm to access data in the OSS bucket.
   * > - If the gateway version is earlier than 2.0.0 or this parameter is not correctly specified, the gateway uses the OSS v1 signature algorithm to access data in the OSS bucket.
   * 
   * @example
   * cn-hangzhou
   */
  ossBucketRegionId?: string;
  /**
   * @remarks
   * Specifies whether SSL access to the OSS bucket is enabled for the file share. Valid values:
   * 
   * - true (default): yes
   * 
   * - false: no
   * 
   * @example
   * true
   */
  ossBucketSsl?: boolean;
  /**
   * @remarks
   * The endpoint of the region where the OSS bucket that corresponds to the file share is located.
   * > You can use an internal network or public endpoint. If the OSS bucket and the gateway are in the same region, use an internal network endpoint, such as oss-cn-hangzhou-internal.aliyuncs.com.
   * 
   * This parameter is required.
   * 
   * @example
   * oss-cn-hangzhou-internal.aliyuncs.com
   */
  ossEndpoint?: string;
  /**
   * @remarks
   * The collection of directory paths that use replication mode. Only the specified directories use replication mode.
   * > To configure this parameter, contact Alibaba Cloud to apply for whitelist access.
   * 
   * @example
   * test1
   */
  partialSyncPaths?: string;
  /**
   * @remarks
   * The subdirectory path in the OSS bucket that corresponds to the file share. If this parameter is left empty, the root directory of the bucket is used.
   * 
   * @example
   * test1
   */
  pathPrefix?: string;
  /**
   * @remarks
   * The reverse synchronization interval for the file share. Valid values: 15 to 36000.
   * 
   * > If replication mode and reverse synchronization with file data download are enabled, the valid values are 3600 to 36000.
   * 
   * @example
   * 4500
   */
  pollingInterval?: number;
  /**
   * @remarks
   * The list of clients that have read-only permissions on the file share over the NFS protocol. You can specify IP addresses or IP address ranges. Separate multiple clients with commas (,).
   * 
   * @example
   * 12.12.12.12
   */
  readOnlyClientList?: string;
  /**
   * @remarks
   * The list of users who have read-only permissions on the file share over the SMB protocol. Separate multiple users with commas (,).
   * 
   * > 
   * > - This parameter is invalid for the NFS protocol.
   * 
   * @example
   * userA，userB
   */
  readOnlyUserList?: string;
  /**
   * @remarks
   * The list of clients that have read and write permissions on the file share over the NFS protocol. You can specify IP addresses or IP address ranges. Separate multiple clients with commas (,).
   * 
   * @example
   * 12.12.12.12
   */
  readWriteClientList?: string;
  /**
   * @remarks
   * The list of users who have read and write permissions on the file share over the SMB protocol. Separate multiple users with commas (,).
   * >
   * > - This parameter is invalid for the NFS protocol.
   * 
   * @example
   * user1，user2
   */
  readWriteUserList?: string;
  /**
   * @remarks
   * Specifies whether reverse synchronization is enabled for the file share. Valid values:
   * 
   * - false (default): no
   * 
   * - true: yes
   * 
   * @example
   * false
   */
  remoteSync?: boolean;
  /**
   * @remarks
   * Specifies whether to download file data in replication mode. Valid values:
   * 
   * - false (default): no
   * - true: yes
   * 
   * > This parameter takes effect only when reverse synchronization is enabled for the share or the share is added to an express synchronization group.
   * 
   * @example
   * false
   */
  remoteSyncDownload?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * AES256
   */
  serverSideAlgorithm?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * xxxxx
   */
  serverSideCmk?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * false
   */
  serverSideEncryption?: boolean;
  /**
   * @remarks
   * The file share protocol. Valid values:
   * 
   * - NFS
   * 
   * - SMB
   * 
   * This parameter is required.
   * 
   * @example
   * NFS
   */
  shareProtocol?: string;
  /**
   * @remarks
   * The user mapping for the file share over the NFS protocol. Valid values:
   * 
   * - none (default)
   * 
   * - root_squash
   * 
   * - all_squash
   * 
   * - all_anonymous
   * 
   * @example
   * none
   */
  squash?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. Do not set this parameter.
   * 
   * @example
   * false
   */
  supportArchive?: boolean;
  /**
   * @remarks
   * Specifies whether the transfer acceleration feature is enabled for the file share. This feature requires that transfer acceleration is enabled for the corresponding OSS bucket.
   * > This parameter is supported by gateways of version 1.3.0 or later.
   * 
   * @example
   * false
   */
  transferAcceleration?: boolean;
  /**
   * @remarks
   * Specifies whether permission control by using Windows access control lists (ACLs) is enabled for the file share over the SMB protocol. This feature requires an Active Directory (AD) domain. Valid values:
   * 
   * - false (default): no
   * - true: yes
   * 
   * > This parameter is supported by gateways of version 1.0.45 or later.
   * 
   * @example
   * false
   */
  windowsAcl?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessBasedEnumeration: 'AccessBasedEnumeration',
      backendLimit: 'BackendLimit',
      bindIPAddr: 'BindIPAddr',
      browsable: 'Browsable',
      bucketInfos: 'BucketInfos',
      bucketStub: 'BucketStub',
      bypassCacheRead: 'BypassCacheRead',
      cacheMode: 'CacheMode',
      clientSideCmk: 'ClientSideCmk',
      clientSideEncryption: 'ClientSideEncryption',
      directIO: 'DirectIO',
      downloadLimit: 'DownloadLimit',
      fastReclaim: 'FastReclaim',
      frontendLimit: 'FrontendLimit',
      gatewayId: 'GatewayId',
      ignoreDelete: 'IgnoreDelete',
      inPlace: 'InPlace',
      kmsRotatePeriod: 'KmsRotatePeriod',
      lagPeriod: 'LagPeriod',
      localFilePath: 'LocalFilePath',
      name: 'Name',
      nfsV4Optimization: 'NfsV4Optimization',
      ossBucketName: 'OssBucketName',
      ossBucketRegionId: 'OssBucketRegionId',
      ossBucketSsl: 'OssBucketSsl',
      ossEndpoint: 'OssEndpoint',
      partialSyncPaths: 'PartialSyncPaths',
      pathPrefix: 'PathPrefix',
      pollingInterval: 'PollingInterval',
      readOnlyClientList: 'ReadOnlyClientList',
      readOnlyUserList: 'ReadOnlyUserList',
      readWriteClientList: 'ReadWriteClientList',
      readWriteUserList: 'ReadWriteUserList',
      remoteSync: 'RemoteSync',
      remoteSyncDownload: 'RemoteSyncDownload',
      securityToken: 'SecurityToken',
      serverSideAlgorithm: 'ServerSideAlgorithm',
      serverSideCmk: 'ServerSideCmk',
      serverSideEncryption: 'ServerSideEncryption',
      shareProtocol: 'ShareProtocol',
      squash: 'Squash',
      supportArchive: 'SupportArchive',
      transferAcceleration: 'TransferAcceleration',
      windowsAcl: 'WindowsAcl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessBasedEnumeration: 'boolean',
      backendLimit: 'number',
      bindIPAddr: 'string',
      browsable: 'boolean',
      bucketInfos: { 'type': 'array', 'itemType': CreateGatewayFileShareRequestBucketInfos },
      bucketStub: 'boolean',
      bypassCacheRead: 'boolean',
      cacheMode: 'string',
      clientSideCmk: 'string',
      clientSideEncryption: 'boolean',
      directIO: 'boolean',
      downloadLimit: 'number',
      fastReclaim: 'boolean',
      frontendLimit: 'number',
      gatewayId: 'string',
      ignoreDelete: 'boolean',
      inPlace: 'boolean',
      kmsRotatePeriod: 'number',
      lagPeriod: 'number',
      localFilePath: 'string',
      name: 'string',
      nfsV4Optimization: 'boolean',
      ossBucketName: 'string',
      ossBucketRegionId: 'string',
      ossBucketSsl: 'boolean',
      ossEndpoint: 'string',
      partialSyncPaths: 'string',
      pathPrefix: 'string',
      pollingInterval: 'number',
      readOnlyClientList: 'string',
      readOnlyUserList: 'string',
      readWriteClientList: 'string',
      readWriteUserList: 'string',
      remoteSync: 'boolean',
      remoteSyncDownload: 'boolean',
      securityToken: 'string',
      serverSideAlgorithm: 'string',
      serverSideCmk: 'string',
      serverSideEncryption: 'boolean',
      shareProtocol: 'string',
      squash: 'string',
      supportArchive: 'boolean',
      transferAcceleration: 'boolean',
      windowsAcl: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.bucketInfos)) {
      $dara.Model.validateArray(this.bucketInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

