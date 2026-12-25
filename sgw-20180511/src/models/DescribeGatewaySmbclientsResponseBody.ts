// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewaySMBClientsResponseBodyClientInfoListClientInfo extends $dara.Model {
  clientIpAddr?: string;
  group?: string;
  protocolVersion?: string;
  signing?: string;
  username?: string;
  static names(): { [key: string]: string } {
    return {
      clientIpAddr: 'ClientIpAddr',
      group: 'Group',
      protocolVersion: 'ProtocolVersion',
      signing: 'Signing',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIpAddr: 'string',
      group: 'string',
      protocolVersion: 'string',
      signing: 'string',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewaySMBClientsResponseBodyClientInfoList extends $dara.Model {
  clientInfo?: DescribeGatewaySMBClientsResponseBodyClientInfoListClientInfo[];
  static names(): { [key: string]: string } {
    return {
      clientInfo: 'ClientInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientInfo: { 'type': 'array', 'itemType': DescribeGatewaySMBClientsResponseBodyClientInfoListClientInfo },
    };
  }

  validate() {
    if(Array.isArray(this.clientInfo)) {
      $dara.Model.validateArray(this.clientInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewaySMBClientsResponseBody extends $dara.Model {
  clientInfoList?: DescribeGatewaySMBClientsResponseBodyClientInfoList;
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The request result description.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 89398CFB-4EB6-4C7E-BB3C-EF213A***
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: Successful.
   * 
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of SMB clients.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      clientInfoList: 'ClientInfoList',
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientInfoList: DescribeGatewaySMBClientsResponseBodyClientInfoList,
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.clientInfoList && typeof (this.clientInfoList as any).validate === 'function') {
      (this.clientInfoList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

