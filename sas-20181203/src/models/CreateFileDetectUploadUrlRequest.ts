// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileDetectUploadUrlRequestHashKeyContextList extends $dara.Model {
  /**
   * @remarks
   * The file size. If the file size exceeds the limit, the upload parameters are not returned. Unit: bytes.
   * 
   * @example
   * 2698557
   */
  fileSize?: number;
  /**
   * @remarks
   * The file hash.
   * 
   * @example
   * 30319dd5cee8f894766e479cac170da0
   */
  hashKey?: string;
  static names(): { [key: string]: string } {
    return {
      fileSize: 'FileSize',
      hashKey: 'HashKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSize: 'number',
      hashKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateFileDetectUploadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The file identifier. Only MD5 is supported. You can specify up to 100 elements in the list.
   * > **HashKeyList** and **HashKeyContextList** cannot be empty at the same time.
   */
  hashKeyContextList?: CreateFileDetectUploadUrlRequestHashKeyContextList[];
  /**
   * @remarks
   * The unique identifier of the file. You can specify up to 100 elements in the list.
   * > **HashKeyList** and **HashKeyContextList** cannot be empty at the same time.
   */
  hashKeyList?: string[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The file type. Valid values:
   * - **0**: Uncertain file type.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      hashKeyContextList: 'HashKeyContextList',
      hashKeyList: 'HashKeyList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hashKeyContextList: { 'type': 'array', 'itemType': CreateFileDetectUploadUrlRequestHashKeyContextList },
      hashKeyList: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      type: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.hashKeyContextList)) {
      $dara.Model.validateArray(this.hashKeyContextList);
    }
    if(Array.isArray(this.hashKeyList)) {
      $dara.Model.validateArray(this.hashKeyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

