// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayNFSClientsResponseBodyClientInfoListClientInfo extends $dara.Model {
  clientIpAddr?: string;
  hasNFSv3?: boolean;
  hasNFSv40?: boolean;
  hasNFSv41?: boolean;
  static names(): { [key: string]: string } {
    return {
      clientIpAddr: 'ClientIpAddr',
      hasNFSv3: 'HasNFSv3',
      hasNFSv40: 'HasNFSv40',
      hasNFSv41: 'HasNFSv41',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIpAddr: 'string',
      hasNFSv3: 'boolean',
      hasNFSv40: 'boolean',
      hasNFSv41: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGatewayNFSClientsResponseBodyClientInfoList extends $dara.Model {
  clientInfo?: DescribeGatewayNFSClientsResponseBodyClientInfoListClientInfo[];
  static names(): { [key: string]: string } {
    return {
      clientInfo: 'ClientInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientInfo: { 'type': 'array', 'itemType': DescribeGatewayNFSClientsResponseBodyClientInfoListClientInfo },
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

export class DescribeGatewayNFSClientsResponseBody extends $dara.Model {
  clientInfoList?: DescribeGatewayNFSClientsResponseBodyClientInfoList;
  /**
   * @remarks
   * The status code. The status code 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the returned page.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F694EBF3-59AB-1DDD-B5B4-87CB7D6A****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - true: The request was successful.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of clients.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * Indicates whether the gateway supports NFS v3 mounts. Valid values:
   * 
   * - true: The gateway supports NFS v3 mounts.
   * - false: The gateway does not support NFS v3 mounts.
   * 
   * @example
   * true
   */
  version3Enabled?: boolean;
  /**
   * @remarks
   * Indicates whether the gateway supports NFS v4.0 mounts. Valid values:
   * 
   * - true: The gateway supports NFS v4.0 mounts.
   * - false: The gateway does not support NFS v4.0 mounts.
   * 
   * @example
   * true
   */
  version40Enabled?: boolean;
  /**
   * @remarks
   * Indicates whether the gateway supports NFS v4.1 mounts. Valid values:
   * 
   * - true: The gateway supports NFS v4.1 mounts.
   * - false: The gateway does not support NFS v4.1 mounts.
   * 
   * @example
   * false
   */
  version41Enabled?: boolean;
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
      version3Enabled: 'Version3Enabled',
      version40Enabled: 'Version40Enabled',
      version41Enabled: 'Version41Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientInfoList: DescribeGatewayNFSClientsResponseBodyClientInfoList,
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
      version3Enabled: 'boolean',
      version40Enabled: 'boolean',
      version41Enabled: 'boolean',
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

