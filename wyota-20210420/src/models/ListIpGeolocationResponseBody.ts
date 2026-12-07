// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIpGeolocationResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of locations for the public IP addresses of terminals.
   */
  locationLists?: string[];
  static names(): { [key: string]: string } {
    return {
      locationLists: 'LocationLists',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locationLists: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.locationLists)) {
      $dara.Model.validateArray(this.locationLists);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIpGeolocationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code that indicates the business processing result. You can use this code along with the error message for troubleshooting when a call fails.
   * 
   * @example
   * PARAM_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The query result for the location of the public IP address of the terminal.
   */
  data?: ListIpGeolocationResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * parameter error
   */
  message?: string;
  /**
   * @remarks
   * The request ID used to locate the call.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. Valid values: true: The call is successful. false: The call failed.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListIpGeolocationResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

