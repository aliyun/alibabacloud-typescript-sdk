// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGatewayBlockVolumeRequest extends $dara.Model {
  /**
   * @remarks
   * The cache mode of the block volume. Default value: Cache. Valid values:
   * 
   * - Cache: cache mode.
   * 
   * - WriteThrough: write-through mode.
   * 
   * > 
   * > - This parameter is required.
   * > - In cache mode, read and write operations preferentially access the local cache of the gateway. In write-through mode, read and write operations directly access the OSS bucket in the cloud. In most cases, the cache mode provides better read and write performance.
   * 
   * @example
   * Cache
   */
  cacheMode?: string;
  /**
   * @remarks
   * Specifies whether to enable Challenge-Handshake Authentication Protocol (CHAP) authentication for iSCSI access to the block volume. Currently, only CHAP inbound authentication is supported.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  chapEnabled?: boolean;
  /**
   * @remarks
   * The password for inbound authentication when CHAP authentication is enabled for iSCSI access to the block volume. The password must be 12 to 16 characters in length, and can contain letters, digits, and the following special characters: !, @, #, $, %, ^, &amp;, and *.
   * 
   * > This parameter does not take effect if CHAP authentication is disabled.
   * 
   * @example
   * chapInPassword
   */
  chapInPassword?: string;
  /**
   * @remarks
   * The username for inbound authentication when CHAP authentication is enabled for iSCSI access to the block volume. The username must be 1 to 32 characters in length, and can contain letters and digits.
   * 
   * > This parameter does not take effect if CHAP authentication is disabled.
   * 
   * @example
   * chapInUser
   */
  chapInUser?: string;
  /**
   * @remarks
   * The storage allocation unit of the block volume. This is the minimum allocation unit of the block volume. For optimal storage efficiency, we recommend that you set this parameter to the same value as the storage allocation unit of your application. Unit: bytes. Valid values:
   * 
   * - 8192
   * 
   * - 16384
   * 
   * - 32768
   * 
   * - 65536
   * 
   * - 131072
   * 
   * Default value: 32768.
   * 
   * > This parameter does not take effect if recovery is enabled.
   * 
   * @example
   * 32768
   */
  chunkSize?: number;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000dt67z4ijngqvh1***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The internal device name of the cache disk used by the block volume. You can obtain the name by calling the DescribeGatewayCaches operation.
   * 
   * > 
   * > - If CacheMode is set to Cache, LocalFilePath is required.
   * > - If CacheMode is set to WriteThrough, this parameter does not take effect.
   * 
   * @example
   * /dev/vdb
   */
  localFilePath?: string;
  /**
   * @remarks
   * The name of the block volume. The name must be 1 to 32 characters in length, and can contain lowercase letters and digits. It must start with a lowercase letter.
   * 
   * This parameter is required.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * The name of the OSS bucket that corresponds to the block volume.
   * 
   * > Block volumes do not support OSS buckets with the back-to-origin feature.
   * 
   * This parameter is required.
   * 
   * @example
   * bucketName
   */
  ossBucketName?: string;
  /**
   * @remarks
   * The ID of the region where the OSS bucket that corresponds to the block volume is located.
   * 
   * @example
   * cn-hangzhou
   */
  ossBucketRegionId?: string;
  /**
   * @remarks
   * Specifies whether to enable SSL access to the OSS bucket for the block volume.
   * 
   * Default value: true.
   * 
   * @example
   * true
   */
  ossBucketSsl?: boolean;
  /**
   * @remarks
   * The endpoint of the region where the OSS bucket that corresponds to the block volume is located.
   * 
   * > Endpoints are classified into internal endpoints and public endpoints. If the OSS bucket and the gateway are in the same region, we recommend that you use an internal endpoint, such as oss-cn-shanghai-internal.aliyuncs.com.
   * 
   * This parameter is required.
   * 
   * @example
   * oss-cn-shanghai-internal.aliyuncs.com
   */
  ossEndpoint?: string;
  /**
   * @remarks
   * Specifies whether to enable recovery for the block volume. If recovery is enabled and the OSS bucket was previously used as cloud storage for a block volume, the gateway attempts to use the metadata set in the bucket to recover the block volume.
   * 
   * Default value: false. A new block volume is created by using the OSS bucket.
   * 
   * @example
   * false
   */
  recovery?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * The capacity of the block volume. Unit: GB. Valid values:
   * 
   * 1 to 262144.
   * 
   * Default value: 100.
   * 
   * > This parameter does not take effect if recovery is enabled.
   * 
   * @example
   * 100
   */
  size?: number;
  /**
   * @remarks
   * The protocol of the block volume. Valid value: iSCSI.
   * 
   * This parameter is required.
   * 
   * @example
   * iSCSI
   */
  volumeProtocol?: string;
  static names(): { [key: string]: string } {
    return {
      cacheMode: 'CacheMode',
      chapEnabled: 'ChapEnabled',
      chapInPassword: 'ChapInPassword',
      chapInUser: 'ChapInUser',
      chunkSize: 'ChunkSize',
      gatewayId: 'GatewayId',
      localFilePath: 'LocalFilePath',
      name: 'Name',
      ossBucketName: 'OssBucketName',
      ossBucketRegionId: 'OssBucketRegionId',
      ossBucketSsl: 'OssBucketSsl',
      ossEndpoint: 'OssEndpoint',
      recovery: 'Recovery',
      securityToken: 'SecurityToken',
      size: 'Size',
      volumeProtocol: 'VolumeProtocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheMode: 'string',
      chapEnabled: 'boolean',
      chapInPassword: 'string',
      chapInUser: 'string',
      chunkSize: 'number',
      gatewayId: 'string',
      localFilePath: 'string',
      name: 'string',
      ossBucketName: 'string',
      ossBucketRegionId: 'string',
      ossBucketSsl: 'boolean',
      ossEndpoint: 'string',
      recovery: 'boolean',
      securityToken: 'string',
      size: 'number',
      volumeProtocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

