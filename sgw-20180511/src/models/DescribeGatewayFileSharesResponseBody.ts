// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayFileSharesResponseBodyFileSharesFileShare extends $dara.Model {
  accessBasedEnumeration?: boolean;
  activeMessages?: number;
  address?: string;
  beLimit?: number;
  bindIPAddr?: string;
  browsable?: boolean;
  bucketInfos?: string;
  bucketsStub?: boolean;
  bypassCacheRead?: boolean;
  cacheMode?: string;
  clientSideCmk?: string;
  clientSideEncryption?: boolean;
  directIO?: boolean;
  diskId?: string;
  diskType?: string;
  downloadLimit?: number;
  downloadQueue?: number;
  downloadRate?: number;
  enabled?: boolean;
  expressSyncId?: string;
  fastReclaim?: boolean;
  feLimit?: number;
  fileNumLimit?: number;
  fsSizeLimit?: number;
  highWatermark?: number;
  ignoreDelete?: boolean;
  inPlace?: boolean;
  inRate?: number;
  indexId?: string;
  kmsRotatePeriod?: string;
  lagPeriod?: number;
  localPath?: string;
  lowWatermark?: number;
  mnsHealth?: string;
  name?: string;
  nfsV4Optimization?: boolean;
  noPartition?: boolean;
  obsoleteBuckets?: string;
  ossBucketName?: string;
  ossBucketRegionId?: string;
  ossBucketSsl?: boolean;
  ossEndpoint?: string;
  ossHealth?: string;
  ossUsed?: number;
  outRate?: number;
  partialSyncPaths?: string;
  pathPrefix?: string;
  pollingInterval?: number;
  protocol?: string;
  remainingMetaSpace?: number;
  remoteSync?: boolean;
  remoteSyncDownload?: boolean;
  roClientList?: string;
  roUserList?: string;
  rwClientList?: string;
  rwUserList?: string;
  serverSideAlgorithm?: string;
  serverSideCmk?: string;
  serverSideEncryption?: boolean;
  size?: number;
  squash?: string;
  state?: string;
  status?: string;
  supportArchive?: boolean;
  syncProgress?: number;
  throttling?: boolean;
  totalDownload?: number;
  totalUpload?: number;
  transferAcceleration?: boolean;
  uploadQueue?: number;
  used?: number;
  windowsAcl?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessBasedEnumeration: 'AccessBasedEnumeration',
      activeMessages: 'ActiveMessages',
      address: 'Address',
      beLimit: 'BeLimit',
      bindIPAddr: 'BindIPAddr',
      browsable: 'Browsable',
      bucketInfos: 'BucketInfos',
      bucketsStub: 'BucketsStub',
      bypassCacheRead: 'BypassCacheRead',
      cacheMode: 'CacheMode',
      clientSideCmk: 'ClientSideCmk',
      clientSideEncryption: 'ClientSideEncryption',
      directIO: 'DirectIO',
      diskId: 'DiskId',
      diskType: 'DiskType',
      downloadLimit: 'DownloadLimit',
      downloadQueue: 'DownloadQueue',
      downloadRate: 'DownloadRate',
      enabled: 'Enabled',
      expressSyncId: 'ExpressSyncId',
      fastReclaim: 'FastReclaim',
      feLimit: 'FeLimit',
      fileNumLimit: 'FileNumLimit',
      fsSizeLimit: 'FsSizeLimit',
      highWatermark: 'HighWatermark',
      ignoreDelete: 'IgnoreDelete',
      inPlace: 'InPlace',
      inRate: 'InRate',
      indexId: 'IndexId',
      kmsRotatePeriod: 'KmsRotatePeriod',
      lagPeriod: 'LagPeriod',
      localPath: 'LocalPath',
      lowWatermark: 'LowWatermark',
      mnsHealth: 'MnsHealth',
      name: 'Name',
      nfsV4Optimization: 'NfsV4Optimization',
      noPartition: 'NoPartition',
      obsoleteBuckets: 'ObsoleteBuckets',
      ossBucketName: 'OssBucketName',
      ossBucketRegionId: 'OssBucketRegionId',
      ossBucketSsl: 'OssBucketSsl',
      ossEndpoint: 'OssEndpoint',
      ossHealth: 'OssHealth',
      ossUsed: 'OssUsed',
      outRate: 'OutRate',
      partialSyncPaths: 'PartialSyncPaths',
      pathPrefix: 'PathPrefix',
      pollingInterval: 'PollingInterval',
      protocol: 'Protocol',
      remainingMetaSpace: 'RemainingMetaSpace',
      remoteSync: 'RemoteSync',
      remoteSyncDownload: 'RemoteSyncDownload',
      roClientList: 'RoClientList',
      roUserList: 'RoUserList',
      rwClientList: 'RwClientList',
      rwUserList: 'RwUserList',
      serverSideAlgorithm: 'ServerSideAlgorithm',
      serverSideCmk: 'ServerSideCmk',
      serverSideEncryption: 'ServerSideEncryption',
      size: 'Size',
      squash: 'Squash',
      state: 'State',
      status: 'Status',
      supportArchive: 'SupportArchive',
      syncProgress: 'SyncProgress',
      throttling: 'Throttling',
      totalDownload: 'TotalDownload',
      totalUpload: 'TotalUpload',
      transferAcceleration: 'TransferAcceleration',
      uploadQueue: 'UploadQueue',
      used: 'Used',
      windowsAcl: 'WindowsAcl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessBasedEnumeration: 'boolean',
      activeMessages: 'number',
      address: 'string',
      beLimit: 'number',
      bindIPAddr: 'string',
      browsable: 'boolean',
      bucketInfos: 'string',
      bucketsStub: 'boolean',
      bypassCacheRead: 'boolean',
      cacheMode: 'string',
      clientSideCmk: 'string',
      clientSideEncryption: 'boolean',
      directIO: 'boolean',
      diskId: 'string',
      diskType: 'string',
      downloadLimit: 'number',
      downloadQueue: 'number',
      downloadRate: 'number',
      enabled: 'boolean',
      expressSyncId: 'string',
      fastReclaim: 'boolean',
      feLimit: 'number',
      fileNumLimit: 'number',
      fsSizeLimit: 'number',
      highWatermark: 'number',
      ignoreDelete: 'boolean',
      inPlace: 'boolean',
      inRate: 'number',
      indexId: 'string',
      kmsRotatePeriod: 'string',
      lagPeriod: 'number',
      localPath: 'string',
      lowWatermark: 'number',
      mnsHealth: 'string',
      name: 'string',
      nfsV4Optimization: 'boolean',
      noPartition: 'boolean',
      obsoleteBuckets: 'string',
      ossBucketName: 'string',
      ossBucketRegionId: 'string',
      ossBucketSsl: 'boolean',
      ossEndpoint: 'string',
      ossHealth: 'string',
      ossUsed: 'number',
      outRate: 'number',
      partialSyncPaths: 'string',
      pathPrefix: 'string',
      pollingInterval: 'number',
      protocol: 'string',
      remainingMetaSpace: 'number',
      remoteSync: 'boolean',
      remoteSyncDownload: 'boolean',
      roClientList: 'string',
      roUserList: 'string',
      rwClientList: 'string',
      rwUserList: 'string',
      serverSideAlgorithm: 'string',
      serverSideCmk: 'string',
      serverSideEncryption: 'boolean',
      size: 'number',
      squash: 'string',
      state: 'string',
      status: 'string',
      supportArchive: 'boolean',
      syncProgress: 'number',
      throttling: 'boolean',
      totalDownload: 'number',
      totalUpload: 'number',
      transferAcceleration: 'boolean',
      uploadQueue: 'number',
      used: 'number',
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

export class DescribeGatewayFileSharesResponseBodyFileShares extends $dara.Model {
  fileShare?: DescribeGatewayFileSharesResponseBodyFileSharesFileShare[];
  static names(): { [key: string]: string } {
    return {
      fileShare: 'FileShare',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileShare: { 'type': 'array', 'itemType': DescribeGatewayFileSharesResponseBodyFileSharesFileShare },
    };
  }

  validate() {
    if(Array.isArray(this.fileShare)) {
      $dara.Model.validateArray(this.fileShare);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayFileSharesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  fileShares?: DescribeGatewayFileSharesResponseBodyFileShares;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9A3C3C32-3F37-4658-9D38-945D0799CA0E
   */
  requestId?: string;
  /**
   * @remarks
   * The request result. Valid values:
   * - true: The request is successful.                                
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      fileShares: 'FileShares',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      fileShares: DescribeGatewayFileSharesResponseBodyFileShares,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.fileShares && typeof (this.fileShares as any).validate === 'function') {
      (this.fileShares as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

