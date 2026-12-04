// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageResponseBodyData extends $dara.Model {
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
   * The size of the custom image. The value is a string that includes the numeric value and unit. This field is omitted for built-in images.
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
   * The version of the built-in image. For a custom image, you can view the tag in the image source address.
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

export class GetImageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The image details.
   */
  data?: GetImageResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when you troubleshoot API call issues.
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
      data: GetImageResponseBodyData,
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

