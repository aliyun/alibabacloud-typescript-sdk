// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUploadedArtifactsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1631608800000
   */
  createTime?: number;
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * my-artifact.jar
   */
  fileName?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * Custom JAR package for real-time statistics jobs
   */
  remark?: string;
  /**
   * @remarks
   * The URI of the artifact in the storage system.
   * 
   * @example
   * oss://flink-fullymanaged-ws-123/artifacts/namespaces/test-default/2026-11-30T02-00-00Z/my-artifact.jar
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      fileName: 'fileName',
      remark: 'remark',
      uri: 'uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      fileName: 'string',
      remark: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUploadedArtifactsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of uploaded artifacts.
   */
  data?: ListUploadedArtifactsResponseBodyData[];
  /**
   * @remarks
   * The error code. This parameter is not empty when the success parameter is false, and is empty when the success parameter is true.
   * 
   * @example
   * 990301
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This parameter is not empty when the success parameter is false, and is empty when the success parameter is true.
   * 
   * @example
   * The file does not exist
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code, which is always 200. The success parameter indicates whether the request is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      httpCode: 'httpCode',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListUploadedArtifactsResponseBodyData },
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

