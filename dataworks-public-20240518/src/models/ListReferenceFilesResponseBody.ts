// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListReferenceFilesResponseBodyDataReferenceFiles extends $dara.Model {
  /**
   * @remarks
   * The temporary HTTPS download URL returned by the detail query. The URL is valid for 5 minutes. This parameter may be empty if the file is not uploaded successfully.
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
   * The name of the reference file in the object, excluding the directory.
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
   * The ID of the workspace.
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
   * The upload status. Valid values: Uploading (processing), Uploaded (succeeded), and Failed (failed).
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

export class ListReferenceFilesResponseBodyData extends $dara.Model {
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
   * The current page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of reference files.
   * 
   * @example
   * [{"FileName":"knowledge.md","UploadingStatus":"Uploaded"}]
   */
  referenceFiles?: ListReferenceFilesResponseBodyDataReferenceFiles[];
  /**
   * @remarks
   * The total number of reference files.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      referenceFiles: 'ReferenceFiles',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      referenceFiles: { 'type': 'array', 'itemType': ListReferenceFilesResponseBodyDataReferenceFiles },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.referenceFiles)) {
      $dara.Model.validateArray(this.referenceFiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListReferenceFilesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The BFF response code. The string value `200` indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The pagination result of the reference files.
   * 
   * @example
   * {"TotalCount":1,"ReferenceFiles":[{"FileName":"knowledge.md"}]}
   */
  data?: ListReferenceFilesResponseBodyData;
  /**
   * @remarks
   * The BFF response message. This parameter may be empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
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
      data: ListReferenceFilesResponseBodyData,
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

