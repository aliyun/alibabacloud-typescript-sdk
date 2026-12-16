// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetReferenceFileResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The temporary HTTPS download URL returned in the details query. The URL is valid for 5 minutes. This parameter may be empty if the file is not uploaded successfully.
   * 
   * @example
   * https://example.com/knowledge.md
   */
  contentUrl?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794787200000
   */
  createTime?: number;
  /**
   * @remarks
   * The name of the reference file within the object, excluding the directory path.
   * 
   * @example
   * knowledge.md
   */
  fileName?: string;
  /**
   * @remarks
   * The actual size of the file in bytes.
   * 
   * @example
   * 1024
   */
  fileSize?: number;
  /**
   * @remarks
   * The modification time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794787200000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The ID of the node or workflow.
   * 
   * @example
   * node-id
   */
  objectId?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 23620
   */
  projectId?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The upload status. Valid values: Uploading (in progress), Uploaded (succeeded), and Failed (failed).
   * 
   * @example
   * Uploaded
   */
  uploadingStatus?: string;
  static names(): { [key: string]: string } {
    return {
      contentUrl: 'ContentUrl',
      createTime: 'CreateTime',
      fileName: 'FileName',
      fileSize: 'FileSize',
      modifyTime: 'ModifyTime',
      objectId: 'ObjectId',
      projectId: 'ProjectId',
      regionId: 'RegionId',
      uploadingStatus: 'UploadingStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentUrl: 'string',
      createTime: 'number',
      fileName: 'string',
      fileSize: 'number',
      modifyTime: 'number',
      objectId: 'string',
      projectId: 'number',
      regionId: 'string',
      uploadingStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetReferenceFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The BFF response code. The string `200` indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The metadata of the reference file.
   * 
   * @example
   * {"FileName":"knowledge.md","UploadingStatus":"Uploaded"}
   */
  data?: GetReferenceFileResponseBodyData;
  /**
   * @remarks
   * The BFF request result description. This parameter may be empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0000-ABCD-1234
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetReferenceFileResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

