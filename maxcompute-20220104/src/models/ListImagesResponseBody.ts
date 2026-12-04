// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListImagesResponseBodyDataDataList extends $dara.Model {
  /**
   * @remarks
   * The image description.
   * 
   * @example
   * Python data processing environment
   */
  comment?: string;
  /**
   * @remarks
   * The creation time of the custom image. The value is a UNIX timestamp in seconds. This field is omitted for built-in images.
   * 
   * @example
   * 1795132800
   */
  createTime?: number;
  /**
   * @remarks
   * The label of the built-in image. This field is omitted for custom images.
   * 
   * @example
   * Python
   */
  label?: string;
  /**
   * @remarks
   * The name of the image.
   * 
   * @example
   * example_python_image
   */
  name?: string;
  /**
   * @remarks
   * The source address of the custom image in Container Registry. The address includes the namespace, repository, and version tag.
   * 
   * @example
   * registry.cn-hangzhou.aliyuncs.com/example_namespace/example_python:1.0
   */
  repository?: string;
  /**
   * @remarks
   * The size of the custom image. The value is a string that contains the numeric value and unit. This field is omitted for built-in images.
   * 
   * @example
   * 256MB
   */
  size?: string;
  /**
   * @remarks
   * The status of the custom image. Valid values: INITIALIZING (initializing), SUCCESS (normal), FAILED (failed), and DELETING (deleting). This field is omitted for built-in images.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The version of the built-in image. For custom images, you can view the tag from the image source address.
   * 
   * @example
   * 3.11
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      createTime: 'createTime',
      label: 'label',
      name: 'name',
      repository: 'repository',
      size: 'size',
      status: 'status',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      createTime: 'number',
      label: 'string',
      name: 'string',
      repository: 'string',
      size: 'string',
      status: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListImagesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of images that meet the query conditions.
   */
  dataList?: ListImagesResponseBodyDataDataList[];
  /**
   * @remarks
   * The pagination cursor for the next page.
   * 
   * @example
   * example_next_marker
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of entries to return in this query.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  static names(): { [key: string]: string } {
    return {
      dataList: 'dataList',
      marker: 'marker',
      maxItem: 'maxItem',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataList: { 'type': 'array', 'itemType': ListImagesResponseBodyDataDataList },
      marker: 'string',
      maxItem: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataList)) {
      $dara.Model.validateArray(this.dataList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListImagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of images and cursor pagination information.
   */
  data?: ListImagesResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier for the API request. Provide this identifier when troubleshooting issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListImagesResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

