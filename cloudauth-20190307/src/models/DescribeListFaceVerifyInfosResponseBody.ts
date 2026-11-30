// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeListFaceVerifyInfosResponseBodyFaceVerifyInfos extends $dara.Model {
  /**
   * @remarks
   * The business code.
   * 
   * @example
   * CLOUD_FACE
   */
  bizCode?: string;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * Zhao Si
   */
  certName?: string;
  /**
   * @remarks
   * The ID number.
   * 
   * @example
   * 500382199805086199
   */
  certNo?: string;
  /**
   * @remarks
   * The verification ID.
   * 
   * @example
   * sha8ff58e964152c4c4d21005fb98ecb
   */
  certifyId?: string;
  /**
   * @remarks
   * The time when the facial recognition record was created. The time is in the UNIX timestamp format. Unit: milliseconds. Example: 1740389697000.
   * 
   * @example
   * 1740389697000
   */
  createTime?: string;
  /**
   * @remarks
   * The scene ID.
   * 
   * @example
   * 1000010145
   */
  sceneId?: number;
  /**
   * @remarks
   * The verification status. Valid values:
   * - **1**: Passed.
   * - **2**: Failed.
   * 
   * @example
   * 2
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      bizCode: 'BizCode',
      certName: 'CertName',
      certNo: 'CertNo',
      certifyId: 'CertifyId',
      createTime: 'CreateTime',
      sceneId: 'SceneId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizCode: 'string',
      certName: 'string',
      certNo: 'string',
      certifyId: 'string',
      createTime: 'string',
      sceneId: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeListFaceVerifyInfosResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of face verification records.
   */
  faceVerifyInfos?: DescribeListFaceVerifyInfosResponseBodyFaceVerifyInfos[];
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 20
   */
  itemsPerPage?: number;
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
   * The ID of the request.
   * 
   * @example
   * 1CC27D8E-24BF-5056-B14E-9F26719C9A8D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of verification records.
   * 
   * @example
   * 0
   */
  totalCount?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 3
   */
  totalPages?: number;
  static names(): { [key: string]: string } {
    return {
      faceVerifyInfos: 'FaceVerifyInfos',
      itemsPerPage: 'ItemsPerPage',
      pageNumber: 'PageNumber',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      faceVerifyInfos: { 'type': 'array', 'itemType': DescribeListFaceVerifyInfosResponseBodyFaceVerifyInfos },
      itemsPerPage: 'number',
      pageNumber: 'number',
      requestId: 'string',
      totalCount: 'number',
      totalPages: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.faceVerifyInfos)) {
      $dara.Model.validateArray(this.faceVerifyInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

