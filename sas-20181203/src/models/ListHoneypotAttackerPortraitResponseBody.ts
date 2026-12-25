// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotAttackerPortraitResponseBodyListNetwork extends $dara.Model {
  /**
   * @remarks
   * The list of public IP addresses.
   */
  externalIp?: string[];
  /**
   * @remarks
   * The list of private IP addresses.
   */
  internalIp?: string[];
  /**
   * @remarks
   * The list of originating IP addresses.
   */
  realIp?: string[];
  static names(): { [key: string]: string } {
    return {
      externalIp: 'ExternalIp',
      internalIp: 'InternalIp',
      realIp: 'RealIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      externalIp: { 'type': 'array', 'itemType': 'string' },
      internalIp: { 'type': 'array', 'itemType': 'string' },
      realIp: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.externalIp)) {
      $dara.Model.validateArray(this.externalIp);
    }
    if(Array.isArray(this.internalIp)) {
      $dara.Model.validateArray(this.internalIp);
    }
    if(Array.isArray(this.realIp)) {
      $dara.Model.validateArray(this.realIp);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotAttackerPortraitResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The number of attacks.
   * 
   * @example
   * 10
   */
  attackCount?: number;
  /**
   * @remarks
   * The list of browser information about the attack source.
   */
  browser?: string[];
  /**
   * @remarks
   * The list of host information about the attack source.
   */
  host?: string[];
  /**
   * @remarks
   * The timestamp of the latest discovery. Unit: milliseconds.
   * 
   * @example
   * 1679896965
   */
  lastTime?: number;
  /**
   * @remarks
   * The network information about the attack source.
   */
  network?: ListHoneypotAttackerPortraitResponseBodyListNetwork;
  /**
   * @remarks
   * The ID of the attacker profile.
   * 
   * @example
   * cd48604a-1694-4f03-ade0-ec6994c3****
   */
  portraitId?: string;
  /**
   * @remarks
   * The list of social information about the attack source.
   */
  social?: string[];
  static names(): { [key: string]: string } {
    return {
      attackCount: 'AttackCount',
      browser: 'Browser',
      host: 'Host',
      lastTime: 'LastTime',
      network: 'Network',
      portraitId: 'PortraitId',
      social: 'Social',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackCount: 'number',
      browser: { 'type': 'array', 'itemType': 'string' },
      host: { 'type': 'array', 'itemType': 'string' },
      lastTime: 'number',
      network: ListHoneypotAttackerPortraitResponseBodyListNetwork,
      portraitId: 'string',
      social: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.browser)) {
      $dara.Model.validateArray(this.browser);
    }
    if(Array.isArray(this.host)) {
      $dara.Model.validateArray(this.host);
    }
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
    }
    if(Array.isArray(this.social)) {
      $dara.Model.validateArray(this.social);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotAttackerPortraitResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page for paging in a paged query.
   * 
   * @example
   * 11
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page for paging in a paged query.
   * 
   * @example
   * 2
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page for paging in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 25
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListHoneypotAttackerPortraitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of **200** indicates success, whereas any other value indicates failure. You can use this field to identify the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code of the response.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The list of attacker profiles.
   */
  list?: ListHoneypotAttackerPortraitResponseBodyList[];
  /**
   * @remarks
   * The message returned for the request.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The paging information for a paged query.
   */
  pageInfo?: ListHoneypotAttackerPortraitResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 8A5A2DA6-67EA-5968-960F-6B20FD0C*****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call is successful. Valid values:
   * 
   * - **true**: The API call is successful.
   * - **false**: The API call fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      list: 'List',
      message: 'Message',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      list: { 'type': 'array', 'itemType': ListHoneypotAttackerPortraitResponseBodyList },
      message: 'string',
      pageInfo: ListHoneypotAttackerPortraitResponseBodyPageInfo,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

