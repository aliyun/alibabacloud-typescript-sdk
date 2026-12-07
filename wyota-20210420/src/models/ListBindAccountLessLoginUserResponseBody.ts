// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListBindAccountLessLoginUserResponseBodyDataClients extends $dara.Model {
  /**
   * @remarks
   * The terminal type. Valid values: 1: Zero client. 2: Soft client.
   * 
   * @example
   * 1
   */
  clientType?: number;
  /**
   * @remarks
   * The serial number.
   * 
   * @example
   * ODN49YQCPQYC****
   */
  serialNumber?: string;
  /**
   * @remarks
   * uuid
   * 
   * @example
   * 04873D3898B51A7DF2455C1E1DC9****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      clientType: 'ClientType',
      serialNumber: 'SerialNumber',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientType: 'number',
      serialNumber: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBindAccountLessLoginUserResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of terminals with password-free logon.
   * 
   * @example
   * 2
   */
  bindCount?: number;
  /**
   * @remarks
   * The list of terminals restricted for logon.
   */
  clients?: ListBindAccountLessLoginUserResponseBodyDataClients[];
  /**
   * @remarks
   * The convenience account.
   * 
   * @example
   * user-001
   */
  endUserId?: string;
  /**
   * @remarks
   * Indicates whether the terminal is bound for password-free logon.
   */
  isBindDevice?: boolean;
  /**
   * @remarks
   * The user type. Valid values: SIMPLE, AD.
   * 
   * @example
   * SIMPLE
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      bindCount: 'BindCount',
      clients: 'Clients',
      endUserId: 'EndUserId',
      isBindDevice: 'IsBindDevice',
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindCount: 'number',
      clients: { 'type': 'array', 'itemType': ListBindAccountLessLoginUserResponseBodyDataClients },
      endUserId: 'string',
      isBindDevice: 'boolean',
      userType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.clients)) {
      $dara.Model.validateArray(this.clients);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBindAccountLessLoginUserResponseBody extends $dara.Model {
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
   * The list of users with password-free logon.
   */
  data?: ListBindAccountLessLoginUserResponseBodyData[];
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
   * The ID of the request.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. Valid values: true: Successful. false: Failed.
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
      data: { 'type': 'array', 'itemType': ListBindAccountLessLoginUserResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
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

