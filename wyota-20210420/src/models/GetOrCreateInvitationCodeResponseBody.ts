// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOrCreateInvitationCodeResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The authentication code for device authentication.
   * 
   * @example
   * 000000
   */
  authCode?: string;
  /**
   * @remarks
   * The expiration time of the compute group.
   * 
   * @example
   * 1772162247
   */
  expireTime?: string;
  /**
   * @remarks
   * Indicates whether the code has expired.
   * 
   * @example
   * True
   */
  expired?: boolean;
  static names(): { [key: string]: string } {
    return {
      authCode: 'AuthCode',
      expireTime: 'ExpireTime',
      expired: 'Expired',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authCode: 'string',
      expireTime: 'string',
      expired: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrCreateInvitationCodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * PARAMETER_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The data returned when the call is successful.
   */
  data?: GetOrCreateInvitationCodeResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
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
   * The request ID.
   * 
   * @example
   * C5DCE54A-B266-522E-A6ED-468AF45F5AAA
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * @example
   * true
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
      data: GetOrCreateInvitationCodeResponseBodyData,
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

