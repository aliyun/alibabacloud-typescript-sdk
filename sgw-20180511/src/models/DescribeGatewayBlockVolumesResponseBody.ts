// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayBlockVolumesResponseBodyBlockVolumesBlockVolume extends $dara.Model {
  address?: string;
  cacheMode?: string;
  chapEnabled?: boolean;
  chapInUser?: string;
  chunkSize?: number;
  diskId?: string;
  diskType?: string;
  enabled?: boolean;
  indexId?: string;
  localPath?: string;
  lunId?: number;
  name?: string;
  ossBucketName?: string;
  ossBucketRegionId?: string;
  ossBucketSsl?: boolean;
  ossEndpoint?: string;
  port?: number;
  protocol?: string;
  size?: number;
  state?: string;
  status?: number;
  target?: string;
  totalDownload?: number;
  totalUpload?: number;
  volumeState?: number;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      cacheMode: 'CacheMode',
      chapEnabled: 'ChapEnabled',
      chapInUser: 'ChapInUser',
      chunkSize: 'ChunkSize',
      diskId: 'DiskId',
      diskType: 'DiskType',
      enabled: 'Enabled',
      indexId: 'IndexId',
      localPath: 'LocalPath',
      lunId: 'LunId',
      name: 'Name',
      ossBucketName: 'OssBucketName',
      ossBucketRegionId: 'OssBucketRegionId',
      ossBucketSsl: 'OssBucketSsl',
      ossEndpoint: 'OssEndpoint',
      port: 'Port',
      protocol: 'Protocol',
      size: 'Size',
      state: 'State',
      status: 'Status',
      target: 'Target',
      totalDownload: 'TotalDownload',
      totalUpload: 'TotalUpload',
      volumeState: 'VolumeState',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      cacheMode: 'string',
      chapEnabled: 'boolean',
      chapInUser: 'string',
      chunkSize: 'number',
      diskId: 'string',
      diskType: 'string',
      enabled: 'boolean',
      indexId: 'string',
      localPath: 'string',
      lunId: 'number',
      name: 'string',
      ossBucketName: 'string',
      ossBucketRegionId: 'string',
      ossBucketSsl: 'boolean',
      ossEndpoint: 'string',
      port: 'number',
      protocol: 'string',
      size: 'number',
      state: 'string',
      status: 'number',
      target: 'string',
      totalDownload: 'number',
      totalUpload: 'number',
      volumeState: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayBlockVolumesResponseBodyBlockVolumes extends $dara.Model {
  blockVolume?: DescribeGatewayBlockVolumesResponseBodyBlockVolumesBlockVolume[];
  static names(): { [key: string]: string } {
    return {
      blockVolume: 'BlockVolume',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockVolume: { 'type': 'array', 'itemType': DescribeGatewayBlockVolumesResponseBodyBlockVolumesBlockVolume },
    };
  }

  validate() {
    if(Array.isArray(this.blockVolume)) {
      $dara.Model.validateArray(this.blockVolume);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayBlockVolumesResponseBody extends $dara.Model {
  blockVolumes?: DescribeGatewayBlockVolumesResponseBodyBlockVolumes;
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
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
   * 787D4AD4-5536-4C36-9FB0-D74C0554D344
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      blockVolumes: 'BlockVolumes',
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockVolumes: DescribeGatewayBlockVolumesResponseBodyBlockVolumes,
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.blockVolumes && typeof (this.blockVolumes as any).validate === 'function') {
      (this.blockVolumes as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

