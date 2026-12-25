// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGatewayFileShareRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable Windows access-based enumeration (ABE) over the SMB protocol. This parameter takes effect only when the \`WindowsAcl\` parameter is set to \`true\`. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > * This parameter is available for file gateways that run version 1.0.45 or later.
   * 
   * @example
   * false
   */
  accessBasedEnumeration?: boolean;
  /**
   * @remarks
   * The maximum upload speed of the file share, in MB/s. Valid values: 0 to 1280. A value of 0 indicates no limit.
   * 
   * > If you also set FrontendLimit, the value of BackendLimit cannot be less than the value of FrontendLimit.
   * 
   * @example
   * 0
   */
  backendLimit?: number;
  /**
   * @remarks
   * Specifies whether the file share is browsable over the SMB protocol. A browsable file share can be discovered in Network Neighborhood. Valid values:
   * 
   * - true (default): Yes.
   * 
   * - false: No.
   * 
   * > * This parameter is invalid for the NFS protocol.
   * 
   * @example
   * false
   */
  browsable?: boolean;
  /**
   * @remarks
   * Specifies whether to enable direct OSS reads for the file share. If enabled, data is read directly from OSS without passing through the gateway cache. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > * This feature is not recommended for most use cases.
   * 
   * @example
   * false
   */
  bypassCacheRead?: boolean;
  /**
   * @remarks
   * The cache mode of the file share. Call the DescribeGatewayFileShares operation to obtain the cache mode. This parameter cannot be modified.
   * 
   * @example
   * Cache
   */
  cacheMode?: string;
  /**
   * @remarks
   * Deprecated.
   * 
   * @example
   * b1e08822-1e9c-4f8e-9dd1-a740cb200***
   */
  clientSideCmk?: string;
  /**
   * @remarks
   * Deprecated.
   * 
   * @example
   * false
   */
  clientSideEncryption?: boolean;
  /**
   * @remarks
   * Specifies whether to enable Direct I/O (DirectIO) for data transfer on the file share. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * @example
   * false
   */
  directIO?: boolean;
  /**
   * @remarks
   * The maximum download speed of the file share, in MB/s. Valid values: 0 to 12800. A value of 0 indicates no limit. This parameter can be set only if the file share is in replication mode and file data download is enabled. This parameter is available for file gateways that run version 1.3.0 or later.
   * 
   * > This parameter is valid only when remote sync is enabled for the file share or the file share is added to an express synchronization group.
   * 
   * @example
   * 0
   */
  downloadLimit?: number;
  /**
   * @remarks
   * Specifies whether to enable upload optimization for the file share. This feature is suitable for scenarios where data is only backed up to the cloud. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > This parameter is available for file gateways that run version 1.0.39 or later.
   * 
   * @example
   * true
   */
  fastReclaim?: boolean;
  /**
   * @remarks
   * The maximum write speed of the file share, in MB/s. Valid values: 0 to 1280. A value of 0 indicates no limit.
   * 
   * @example
   * 0
   */
  frontendLimit?: number;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000c6hshwukkbryp****
   */
  gatewayId?: string;
  /**
   * @remarks
   * Specifies whether to ignore file deletions. If this feature is enabled, deleting a file on the gateway does not delete the corresponding file in OSS. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > This parameter is available for file gateways that run version 1.0.40 or later.
   * 
   * @example
   * true
   */
  ignoreDelete?: boolean;
  /**
   * @remarks
   * This parameter is deprecated. Do not set this parameter.
   * 
   * @example
   * false
   */
  inPlace?: boolean;
  /**
   * @remarks
   * The ID of the file share. Call the DescribeGatewayFileShares operation to obtain the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * NFStest
   */
  indexId?: string;
  /**
   * @remarks
   * Deprecated.
   * 
   * @example
   * 0
   */
  kmsRotatePeriod?: number;
  /**
   * @remarks
   * The synchronization latency, in seconds. This is the delay for synchronizing the gateway\"s local cache with OSS. Valid values: 5 to 120. The default value is 5.
   * 
   * > - This parameter is available for file gateways that run version 1.0.40 or later.
   * 
   * @example
   * 5
   */
  lagPeriod?: number;
  /**
   * @remarks
   * The name of the file share. Call the DescribeGatewayFileShares operation to obtain the name. This parameter cannot be modified.
   * 
   * This parameter is required.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether to enable NFSv4 optimization to improve mount and upload efficiency over the NFS protocol. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > * After you enable this feature, you cannot mount the file share using NFSv3. This parameter is available for file gateways that run version 1.2.0 or later.
   * 
   * @example
   * true
   */
  nfsV4Optimization?: boolean;
  /**
   * @remarks
   * The remote sync interval, in seconds. This parameter is required if you enable remote sync. Valid values: 15 to 36000.
   * 
   * > If the file share is in replication mode and remote sync is enabled to download file data, the valid values are 3600 to 36000.
   * 
   * @example
   * 36000
   */
  pollingInterval?: number;
  /**
   * @remarks
   * The list of clients that have read-only permissions on the file share over the NFS protocol. The clients can be IP addresses or IP address ranges. Separate multiple clients with commas (,).
   * 
   * @example
   * 172.16.146.100
   */
  readOnlyClientList?: string;
  /**
   * @remarks
   * The list of users who have read-only permissions on the file share over the SMB protocol. Separate multiple users with commas (,).
   * 
   * > - This parameter is invalid for the NFS protocol.
   * 
   * @example
   * user1,user2
   */
  readOnlyUserList?: string;
  /**
   * @remarks
   * The list of clients that have read and write permissions on the file share over the NFS protocol. The clients can be IP addresses or IP address ranges. Separate multiple clients with commas (,).
   * 
   * @example
   * 172.16.146.100
   */
  readWriteClientList?: string;
  /**
   * @remarks
   * The list of users who have read and write permissions on the file share over the SMB protocol. Separate multiple users with commas (,).
   * 
   * > - This parameter is invalid for the NFS protocol.
   * 
   * @example
   * user1,user2
   */
  readWriteUserList?: string;
  /**
   * @remarks
   * Specifies whether to enable remote sync for the file share. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * @example
   * true
   */
  remoteSync?: boolean;
  /**
   * @remarks
   * Specifies whether to download file data in replication mode. This parameter is available for file gateways that run version 1.2.0 or later. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > This parameter is valid only when remote sync is enabled for the file share or the file share is added to an express synchronization group.
   * 
   * @example
   * false
   */
  remoteSyncDownload?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * Deprecated.
   * 
   * @example
   * AES256
   */
  serverSideAlgorithm?: string;
  /**
   * @remarks
   * Deprecated.
   * 
   * @example
   * b1e08822-1e9c-4f8e-9dd1-a740cb200***
   */
  serverSideCmk?: string;
  /**
   * @remarks
   * Deprecated.
   * 
   * @example
   * false
   */
  serverSideEncryption?: boolean;
  /**
   * @remarks
   * The user mapping for the file share over the NFS protocol. The default value is none. Valid values:
   * 
   * - none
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
   * Specifies whether to enable transfer acceleration for the file share. The corresponding OSS bucket must also have transfer acceleration enabled.
   * 
   * > - This parameter is available for file gateways that run version 1.3.0 or later.
   * 
   * @example
   * false
   */
  transferAcceleration?: boolean;
  /**
   * @remarks
   * Specifies whether to enable access control through a Windows access control list (ACL) over the SMB protocol. This feature requires an Active Directory (AD) domain. Valid values:
   * 
   * - false (default): No.
   * 
   * - true: Yes.
   * 
   * > This parameter is available for file gateways that run version 1.0.45 or later.
   * 
   * @example
   * false
   */
  windowsAcl?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessBasedEnumeration: 'AccessBasedEnumeration',
      backendLimit: 'BackendLimit',
      browsable: 'Browsable',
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
      indexId: 'IndexId',
      kmsRotatePeriod: 'KmsRotatePeriod',
      lagPeriod: 'LagPeriod',
      name: 'Name',
      nfsV4Optimization: 'NfsV4Optimization',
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
      squash: 'Squash',
      transferAcceleration: 'TransferAcceleration',
      windowsAcl: 'WindowsAcl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessBasedEnumeration: 'boolean',
      backendLimit: 'number',
      browsable: 'boolean',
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
      indexId: 'string',
      kmsRotatePeriod: 'number',
      lagPeriod: 'number',
      name: 'string',
      nfsV4Optimization: 'boolean',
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
      squash: 'string',
      transferAcceleration: 'boolean',
      windowsAcl: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

