// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainBasicConfigsResponseBodyDomainConfigs extends $dara.Model {
  /**
   * @remarks
   * The access mode of the domain name. Valid values:
   * 
   * - **waf-cloud-dns**: CNAME access.
   * - **waf-cloud-native**: transparent access.
   * 
   * @example
   * waf-cloud-dns
   */
  accessType?: string;
  /**
   * @remarks
   * The status of the custom mitigation policy feature. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  aclStatus?: number;
  /**
   * @remarks
   * The mode of the HTTP flood protection feature. Valid values:
   * 
   * - **0**: **Protection** mode.
   * - **1**: **Protection-Emergency** mode.
   * 
   * @example
   * 0
   */
  ccMode?: number;
  /**
   * @remarks
   * The status of the HTTP flood protection feature. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  ccStatus?: number;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * www.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The source of the domain configuration. The value is fixed as **WAF**, which indicates that the domain is added through the Web Application Firewall (WAF) service.
   * 
   * @example
   * WAF
   */
  owner?: string;
  /**
   * @remarks
   * The status of the domain configuration. Valid values:
   * 
   * - **0**: invalid (deleted).
   * - **1**: valid (created).
   * - **10**: creating.
   * - **11**: creation failed.
   * - **20**: deleting.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The version number of the current configuration.
   * 
   * @example
   * 0
   */
  version?: number;
  /**
   * @remarks
   * The mode of the rule protection engine feature. Valid values:
   * 
   * - **0**: **Block** mode.
   * - **1**: **Alert** mode.
   * 
   * @example
   * 0
   */
  wafMode?: number;
  /**
   * @remarks
   * The status of the rule protection engine feature. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  wafStatus?: number;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      aclStatus: 'AclStatus',
      ccMode: 'CcMode',
      ccStatus: 'CcStatus',
      domain: 'Domain',
      owner: 'Owner',
      status: 'Status',
      version: 'Version',
      wafMode: 'WafMode',
      wafStatus: 'WafStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      aclStatus: 'number',
      ccMode: 'number',
      ccStatus: 'number',
      domain: 'string',
      owner: 'string',
      status: 'number',
      version: 'number',
      wafMode: 'number',
      wafStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainBasicConfigsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of domain configuration details.
   */
  domainConfigs?: DescribeDomainBasicConfigsResponseBodyDomainConfigs[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19160D5EB0
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of queried domain configurations.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      domainConfigs: 'DomainConfigs',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainConfigs: { 'type': 'array', 'itemType': DescribeDomainBasicConfigsResponseBodyDomainConfigs },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.domainConfigs)) {
      $dara.Model.validateArray(this.domainConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

