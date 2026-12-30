// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPrivateAccessApplicationL7SwitchesResponseBodyL7SwitchesPortRanges extends $dara.Model {
  /**
   * @remarks
   * The start port.
   * 
   * @example
   * 2379
   */
  begin?: number;
  /**
   * @remarks
   * The end port. The value must be greater than or equal to the start port.
   * 
   * @example
   * 24
   */
  end?: number;
  static names(): { [key: string]: string } {
    return {
      begin: 'Begin',
      end: 'End',
    };
  }

  static types(): { [key: string]: any } {
    return {
      begin: 'number',
      end: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPrivateAccessApplicationL7SwitchesResponseBodyL7SwitchesUrlAccessPaths extends $dara.Model {
  /**
   * @remarks
   * The list of HTTP request methods allowed for the paths in this group. An empty value indicates that request methods are not restricted.
   */
  allowMethods?: string[];
  /**
   * @remarks
   * The list of URL paths allowed for access in this group. The list must contain at least 1 path and at most 20 paths. The paths match the path part in the request, excluding the protocol, domain name, and query parameters.
   */
  urls?: string[];
  static names(): { [key: string]: string } {
    return {
      allowMethods: 'AllowMethods',
      urls: 'Urls',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowMethods: { 'type': 'array', 'itemType': 'string' },
      urls: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.allowMethods)) {
      $dara.Model.validateArray(this.allowMethods);
    }
    if(Array.isArray(this.urls)) {
      $dara.Model.validateArray(this.urls);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPrivateAccessApplicationL7SwitchesResponseBodyL7Switches extends $dara.Model {
  /**
   * @remarks
   * The ID of the internal access application.
   * 
   * @example
   * pa-application-bbbc550d7c6e4db6
   */
  applicationId?: string;
  /**
   * @remarks
   * The device tag marking switch. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * 
   * @example
   * Disabled
   */
  devTagMarkStatus?: string;
  /**
   * @remarks
   * The download audit switch for sensitive applications. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * 
   * @example
   * Disabled
   */
  downloadAuditStatus?: string;
  /**
   * @remarks
   * The end port.
   */
  portRanges?: ListPrivateAccessApplicationL7SwitchesResponseBodyL7SwitchesPortRanges[];
  /**
   * @remarks
   * The source IP marking switch. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.**
   * 
   * @example
   * Disabled
   */
  srcIpMarkStatus?: string;
  /**
   * @remarks
   * The status of the internal access policy. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * 
   * @example
   * Disabled
   */
  status?: string;
  /**
   * @remarks
   * The request timeout period.
   * 
   * @example
   * 60
   */
  timeoutSec?: number;
  /**
   * @remarks
   * The URL list type of the application. Allow indicates a whitelist, which allows only requests that match any rule group. Block indicates a blacklist, which blocks only requests that match any rule group. Access is not restricted when no valid rules exist.
   * 
   * @example
   * Allow
   */
  urlAccessMode?: string;
  /**
   * @remarks
   * The maximum number of paths that the current tenant can configure in each URL rule group. Default value: 20. Exact paths and wildcard paths are counted together. A value of 0 indicates that only request methods can be configured.
   * 
   * @example
   * 20
   */
  urlAccessPathLimit?: number;
  /**
   * @remarks
   * The URL access whitelist rules of the application. These rules take effect only when Status is set to Enabled. An empty value indicates that URLs and request methods are not restricted. A request passes the URL check only when the request path and the method simultaneously meet any rule group. Otherwise, the request is blocked. Passing the URL check does not allow requests that have already been blocked by the access policy.
   */
  urlAccessPaths?: ListPrivateAccessApplicationL7SwitchesResponseBodyL7SwitchesUrlAccessPaths[];
  /**
   * @remarks
   * The user marking switch. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * 
   * @example
   * Disabled
   */
  userMarkStatus?: string;
  /**
   * @remarks
   * The host anti-bypass switch. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * 
   * @example
   * Disabled
   */
  zeroTrustStatus?: string;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      devTagMarkStatus: 'DevTagMarkStatus',
      downloadAuditStatus: 'DownloadAuditStatus',
      portRanges: 'PortRanges',
      srcIpMarkStatus: 'SrcIpMarkStatus',
      status: 'Status',
      timeoutSec: 'TimeoutSec',
      urlAccessMode: 'UrlAccessMode',
      urlAccessPathLimit: 'UrlAccessPathLimit',
      urlAccessPaths: 'UrlAccessPaths',
      userMarkStatus: 'UserMarkStatus',
      zeroTrustStatus: 'ZeroTrustStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      devTagMarkStatus: 'string',
      downloadAuditStatus: 'string',
      portRanges: { 'type': 'array', 'itemType': ListPrivateAccessApplicationL7SwitchesResponseBodyL7SwitchesPortRanges },
      srcIpMarkStatus: 'string',
      status: 'string',
      timeoutSec: 'number',
      urlAccessMode: 'string',
      urlAccessPathLimit: 'number',
      urlAccessPaths: { 'type': 'array', 'itemType': ListPrivateAccessApplicationL7SwitchesResponseBodyL7SwitchesUrlAccessPaths },
      userMarkStatus: 'string',
      zeroTrustStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.portRanges)) {
      $dara.Model.validateArray(this.portRanges);
    }
    if(Array.isArray(this.urlAccessPaths)) {
      $dara.Model.validateArray(this.urlAccessPaths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPrivateAccessApplicationL7SwitchesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Layer 7 application configurations.
   */
  l7Switches?: ListPrivateAccessApplicationL7SwitchesResponseBodyL7Switches[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ED459CAD-8D3F-51B8-AEA5-CAABC0325022
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      l7Switches: 'L7Switches',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      l7Switches: { 'type': 'array', 'itemType': ListPrivateAccessApplicationL7SwitchesResponseBodyL7Switches },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.l7Switches)) {
      $dara.Model.validateArray(this.l7Switches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

