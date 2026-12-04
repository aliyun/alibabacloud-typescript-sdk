// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMyFocusResourceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The extended information saved in the watchlist entry. The console saves the region of the resource as a JSON string.
   * 
   * @example
   * {"regionId":"cn-hangzhou"}
   */
  resExt?: string;
  /**
   * @remarks
   * The project name or quota name of the watchlist entry.
   * 
   * @example
   * example_project
   */
  resName?: string;
  /**
   * @remarks
   * The resource type of the watchlist entry. The value is PROJECT for projects.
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

export class ListMyFocusResourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of resources that match the filter conditions. If no resources match the conditions, an empty list is returned.
   */
  data?: ListMyFocusResourceResponseBodyData[];
  /**
   * @remarks
   * The error code returned when the call fails. The example indicates an internal server error.
   * 
   * @example
   * INTERNAL_SERVER_ERROR
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails. The example indicates a database operation failure.
   * 
   * @example
   * Database operation failed
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the error response. The example indicates that the server encountered an unexpected exception.
   * 
   * @example
   * 500
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID of the current call, which can be used to query request logs and troubleshoot exceptions.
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
      data: { 'type': 'array', 'itemType': ListMyFocusResourceResponseBodyData },
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

