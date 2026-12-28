// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileDetectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to identify and decompress compressed packages. Valid values:
   * - **true**: yes
   * - **false**: no
   * 
   * @example
   * false
   */
  decompress?: boolean;
  /**
   * @remarks
   * The maximum number of files to decompress. Maximum value: 1000.
   * 
   * This parameter is required when Decompress is set to true.
   * 
   * @example
   * 100
   */
  decompressMaxFileCount?: number;
  /**
   * @remarks
   * The maximum number of decompression layers when a compressed package contains nested compressed packages at multiple levels. Maximum value: 5.
   * 
   * This parameter is required when Decompress is set to true.
   * 
   * @example
   * 1
   */
  decompressMaxLayer?: number;
  /**
   * @remarks
   * The download URL of the file. You can specify a publicly accessible download URL to directly trigger file detection without uploading the file in advance.
   * 
   * @example
   * https://xxxxxxxx.oss-cn-hangzhou-1.aliyuncs.com/xxxxx/xxxxxxxxxxxxxx?Expires=1671448125&OSSAccessKeyId=xxx
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The unique identifier of the file. This parameter is required and must be set to the MD5 or SHA-256 hash value of the file.
   * 
   * @example
   * 0a212417e65c26ff133cfff28f6c****
   */
  hashKey?: string;
  /**
   * @remarks
   * The storage key of the file in the OSS bucket.
   * 
   * If you submit a file for detection by using a download URL, you do not need to specify this parameter. You can obtain this parameter by calling the [CreateFileDetectUploadUrl](~~CreateFileDetectUploadUrl~~) operation.
   * 
   * Note: If Type is set to 0 and DownloadUrl is not specified, this parameter is required and must be obtained by calling the CreateFileDetectUploadUrl operation.
   * 
   * @example
   * 1/2022/06/23/15/41/16559701077444693a0c6-33b2-4cc2-a99f-9f38b8b8****
   */
  ossKey?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The IP address of the request source.
   * 
   * @example
   * 115.213.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The type of the file to be detected. Valid values:
   * 
   * - **0**: malicious file detection
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      decompress: 'Decompress',
      decompressMaxFileCount: 'DecompressMaxFileCount',
      decompressMaxLayer: 'DecompressMaxLayer',
      downloadUrl: 'DownloadUrl',
      hashKey: 'HashKey',
      ossKey: 'OssKey',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      decompress: 'boolean',
      decompressMaxFileCount: 'number',
      decompressMaxLayer: 'number',
      downloadUrl: 'string',
      hashKey: 'string',
      ossKey: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

