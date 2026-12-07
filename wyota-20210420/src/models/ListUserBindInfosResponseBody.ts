// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserBindInfosResponseBodyDataClients extends $dara.Model {
  /**
   * @remarks
   * The client type. Valid values:
   * - 1: Zero client.
   * - 2: Software client.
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

export class ListUserBindInfosResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The Active Directory (AD) domain.
   * 
   * @example
   * ad.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The number of restricted logon clients.
   * 
   * @example
   * 2
   */
  bindCount?: number;
  /**
   * @remarks
   * The list of restricted logon clients.
   */
  clients?: ListUserBindInfosResponseBodyDataClients[];
  /**
   * @remarks
   * directoryId
   * 
   * @example
   * d-83k2example
   */
  directoryId?: string;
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
   * The user type. Valid values: SIMPLE and AD.
   * 
   * @example
   * SIMPLE
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      bindCount: 'BindCount',
      clients: 'Clients',
      directoryId: 'DirectoryId',
      endUserId: 'EndUserId',
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      bindCount: 'number',
      clients: { 'type': 'array', 'itemType': ListUserBindInfosResponseBodyDataClients },
      directoryId: 'string',
      endUserId: 'string',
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

export class ListUserBindInfosResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code that indicates the business processing result. If the call fails, you can use this code along with the error message for troubleshooting.
   * 
   * @example
   * PARAM_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The list of restricted logon client information for users.
   */
  data?: ListUserBindInfosResponseBodyData[];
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
   * Indicates whether the call was successful. Valid values:
   * - true: The call was successful.
   * - false: The call failed.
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
      data: { 'type': 'array', 'itemType': ListUserBindInfosResponseBodyData },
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

