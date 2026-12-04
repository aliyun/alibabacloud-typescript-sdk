// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AddMyFocusResourceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The optional extended information saved with the focus entry. The console saves the region where the resource is located as a JSON string.
   * 
   * @example
   * {"regionId":"cn-hangzhou"}
   */
  resExt?: string;
  /**
   * @remarks
   * The name of the resource to focus on. Use the project name for projects and the quota name for quotas.
   * 
   * @example
   * example_project
   */
  resName?: string;
  /**
   * @remarks
   * The type of the resource to focus on. Use PROJECT for projects.
   * 
   * @example
   * PROJECT
   */
  resType?: string;
  static names(): { [key: string]: string } {
    return {
      resExt: 'resExt',
      resName: 'resName',
      resType: 'resType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resExt: 'string',
      resName: 'string',
      resType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddMyFocusResourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The focused resource that is successfully added. The response returns the resource type, name, and extended information from the request.
   */
  data?: AddMyFocusResourceResponseBodyData;
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * resType cannot be empty
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code corresponding to the error response. The example shows the status code for a request parameter validation failure.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID of the current call. You can use this ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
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
      data: AddMyFocusResourceResponseBodyData,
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

