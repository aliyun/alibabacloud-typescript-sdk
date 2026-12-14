// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDomainByInstanceIdResponseBodyDnsList extends $dara.Model {
  dns?: string[];
  static names(): { [key: string]: string } {
    return {
      dns: 'Dns',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dns: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.dns)) {
      $dara.Model.validateArray(this.dns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDomainByInstanceIdResponseBodyTagTag extends $dara.Model {
  key?: string;
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDomainByInstanceIdResponseBodyTag extends $dara.Model {
  tag?: QueryDomainByInstanceIdResponseBodyTagTag[];
  static names(): { [key: string]: string } {
    return {
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tag: { 'type': 'array', 'itemType': QueryDomainByInstanceIdResponseBodyTagTag },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDomainByInstanceIdResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether auto-renewal is enabled.
   * 
   * @example
   * true
   */
  autoRenewEnabled?: string;
  /**
   * @remarks
   * The CNNIC registry privacy protection status.
   * 
   * @example
   * UN_SUPPORT
   */
  cnnicPrivacyServiceStatus?: string;
  dnsList?: QueryDomainByInstanceIdResponseBodyDnsList;
  /**
   * @remarks
   * The ID of the domain name group. You can obtain the ID by calling the [QueryDomainGroupList](https://help.aliyun.com/document_detail/69362.html) operation.
   * 
   * @example
   * 1234
   */
  domainGroupId?: number;
  /**
   * @remarks
   * The name of the domain name group.
   * 
   * @example
   * Test group
   */
  domainGroupName?: string;
  /**
   * @remarks
   * The lifecycle status of the domain name. Possible values include REGISTRATION_GRACE_PERIOD (registration grace period), ACTIVE (normal), RENEWAL_GRACE_PERIOD (renewal grace period), REDEMPTION_PERIOD (redemption period), PENDING_DELETE (pending deletion), and EXPIRED (expired). The enumerated values may be extended. Do not rely solely on the current values to implement business logic.
   * 
   * @example
   * ACTIVE
   */
  domainLifecycleStatus?: string;
  /**
   * @remarks
   * The queried domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * Indicates whether the domain name privacy protection service is enabled.
   * 
   * @example
   * false
   */
  domainNameProxyService?: boolean;
  /**
   * @remarks
   * The naming review status of the domain name. Valid values:
   * - **NONAUDIT**: not reviewed
   * - **SUCCEED**: approved
   * - **FAILED**: review failed
   * - **AUDITING**: under review
   * 
   * @example
   * NONAUDIT
   */
  domainNameVerificationStatus?: string;
  /**
   * @remarks
   * The status of the domain name. Valid values:
   * 
   * - 1: renewal required                                 
   * - 2: redemption required                                 
   * - 3: normal
   * 
   * @example
   * 1
   */
  domainStatus?: string;
  /**
   * @remarks
   * The type of the domain name. Valid values:
   * 
   * - New gTLD                                 
   * - gTLD                                 
   * - ccTLD
   * 
   * @example
   * gTLD
   */
  domainType?: string;
  /**
   * @remarks
   * The email address of the domain name registrant.
   * 
   * @example
   * username@example.com
   */
  email?: string;
  /**
   * @remarks
   * Indicates whether the domain name resolution is suspended. Valid values:
   * 
   * - **false**: The domain name resolution is not suspended.
   * - **true**: The domain name resolution is suspended.
   * 
   * @example
   * false
   */
  emailVerificationClientHold?: boolean;
  /**
   * @remarks
   * Indicates whether the email address of the domain name registrant is verified. Valid values:
   * - **0**: The email address is not verified.
   * - **1**: The email address is verified.
   * 
   * @example
   * 1
   */
  emailVerificationStatus?: number;
  /**
   * @remarks
   * The difference in days between the expiration date of the domain name and the current time.
   * 
   * @example
   * 356
   */
  expirationCurrDateDiff?: number;
  /**
   * @remarks
   * The expiration time of the queried domain name. The time format varies based on the site and the Lang parameter. For the China site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-12-07 17:02:13
   */
  expirationDate?: string;
  /**
   * @remarks
   * The timestamp of the expiration time.
   * 
   * @example
   * 1625111915000
   */
  expirationDateLong?: number;
  /**
   * @remarks
   * The expiration status of the domain name. Valid values:
   * - **1**: The domain name is not expired.
   * - **2**: The domain name is expired.
   * 
   * @example
   * 1
   */
  expirationDateStatus?: string;
  /**
   * @remarks
   * The instance ID of the domain name.
   * 
   * @example
   * S20179H1BBI9test
   */
  instanceId?: string;
  /**
   * @remarks
   * Indicates whether the domain name is a premium word. Valid values:
   * - **true**: The domain name is a premium word.
   * - **false**: The domain name is not a premium word.
   * 
   * @example
   * false
   */
  premium?: boolean;
  /**
   * @remarks
   * The domain name privacy service status.
   * 
   * @example
   * UN_SUPPORT
   */
  privacyServiceStatus?: string;
  /**
   * @remarks
   * The real-name verification status of the domain name. Valid values:
   * - **NONAUDIT**: not reviewed
   * - **SUCCEED**: approved
   * - **FAILED**: review failed
   * - **AUDITING**: under review
   * 
   * > The real-name verification status is a combination of the domain name naming review status and the real-name verification status. Real-name verification is considered successful only when both the domain name naming review and the real-name verification are approved.
   * 
   * @example
   * NONAUDIT
   */
  realNameStatus?: string;
  /**
   * @remarks
   * The name of the contact.
   * 
   * @example
   * Test litm
   */
  registrantName?: string;
  /**
   * @remarks
   * The domain name registrant organization.
   * 
   * @example
   * Test litm
   */
  registrantOrganization?: string;
  /**
   * @remarks
   * The type of the domain name registrant. Valid values:
   * - **1**: individual
   * - **2**: organization
   * 
   * @example
   * 1
   */
  registrantType?: string;
  /**
   * @remarks
   * The modification status of the domain name registrant. Valid values:
   * - **PENDING**: The information of the domain name registrant is being modified.
   * - **NORMAL**: normal
   * 
   * @example
   * NORMAL
   */
  registrantUpdatingStatus?: string;
  /**
   * @remarks
   * The registrar.
   * 
   * @example
   * aliyun
   */
  registrar?: string;
  /**
   * @remarks
   * The registration time of the domain name. The time format varies based on the site and the Lang parameter. For the China site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2017-12-07 17:02:13
   */
  registrationDate?: string;
  /**
   * @remarks
   * The timestamp of the registration time.
   * 
   * @example
   * 1625111915000
   */
  registrationDateLong?: number;
  /**
   * @remarks
   * The remark of the domain name.
   * 
   * @example
   * Test remark
   */
  remark?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 23C9B3C4-9E2C-4405-A88D-BD33E459D140
   */
  requestId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfmw6bpc6n7zai
   */
  resourceGroupId?: string;
  tag?: QueryDomainByInstanceIdResponseBodyTag;
  /**
   * @remarks
   * The transfer-out status of the domain name. Valid values:
   * - **NORMAL**: normal
   * - **PENDING**: being transferred out of Alibaba Cloud
   * 
   * @example
   * NORMAL
   */
  transferOutStatus?: string;
  /**
   * @remarks
   * The status of the lock to transfer a domain name to another Alibaba Cloud account. Valid values:
   * - **NONE_SETTING**: Settings not configured
   * - **OPEN**: enabled
   * - **CLOSE**: shutdown
   * 
   * @example
   * CLOSE
   */
  transferProhibitionLock?: string;
  /**
   * @remarks
   * The update prohibition lock status of the domain name. Valid values:
   * - **NONE_SETTING**: not set
   * - **OPEN**: enabled
   * - **CLOSE**: disabled
   * 
   * @example
   * CLOSE
   */
  updateProhibitionLock?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud user (Alibaba Cloud account UID).
   * 
   * @example
   * 121000000****
   */
  userId?: string;
  /**
   * @remarks
   * The Chinese name of the contact.
   * 
   * > This parameter is applicable only to the China site.
   * 
   * @example
   * 李四
   */
  zhRegistrantName?: string;
  /**
   * @remarks
   * The Chinese name of the domain name registrant.
   * 
   * > This parameter is applicable only to the China site.
   * 
   * @example
   * 李四
   */
  zhRegistrantOrganization?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenewEnabled: 'AutoRenewEnabled',
      cnnicPrivacyServiceStatus: 'CnnicPrivacyServiceStatus',
      dnsList: 'DnsList',
      domainGroupId: 'DomainGroupId',
      domainGroupName: 'DomainGroupName',
      domainLifecycleStatus: 'DomainLifecycleStatus',
      domainName: 'DomainName',
      domainNameProxyService: 'DomainNameProxyService',
      domainNameVerificationStatus: 'DomainNameVerificationStatus',
      domainStatus: 'DomainStatus',
      domainType: 'DomainType',
      email: 'Email',
      emailVerificationClientHold: 'EmailVerificationClientHold',
      emailVerificationStatus: 'EmailVerificationStatus',
      expirationCurrDateDiff: 'ExpirationCurrDateDiff',
      expirationDate: 'ExpirationDate',
      expirationDateLong: 'ExpirationDateLong',
      expirationDateStatus: 'ExpirationDateStatus',
      instanceId: 'InstanceId',
      premium: 'Premium',
      privacyServiceStatus: 'PrivacyServiceStatus',
      realNameStatus: 'RealNameStatus',
      registrantName: 'RegistrantName',
      registrantOrganization: 'RegistrantOrganization',
      registrantType: 'RegistrantType',
      registrantUpdatingStatus: 'RegistrantUpdatingStatus',
      registrar: 'Registrar',
      registrationDate: 'RegistrationDate',
      registrationDateLong: 'RegistrationDateLong',
      remark: 'Remark',
      requestId: 'RequestId',
      resourceGroupId: 'ResourceGroupId',
      tag: 'Tag',
      transferOutStatus: 'TransferOutStatus',
      transferProhibitionLock: 'TransferProhibitionLock',
      updateProhibitionLock: 'UpdateProhibitionLock',
      userId: 'UserId',
      zhRegistrantName: 'ZhRegistrantName',
      zhRegistrantOrganization: 'ZhRegistrantOrganization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenewEnabled: 'string',
      cnnicPrivacyServiceStatus: 'string',
      dnsList: QueryDomainByInstanceIdResponseBodyDnsList,
      domainGroupId: 'number',
      domainGroupName: 'string',
      domainLifecycleStatus: 'string',
      domainName: 'string',
      domainNameProxyService: 'boolean',
      domainNameVerificationStatus: 'string',
      domainStatus: 'string',
      domainType: 'string',
      email: 'string',
      emailVerificationClientHold: 'boolean',
      emailVerificationStatus: 'number',
      expirationCurrDateDiff: 'number',
      expirationDate: 'string',
      expirationDateLong: 'number',
      expirationDateStatus: 'string',
      instanceId: 'string',
      premium: 'boolean',
      privacyServiceStatus: 'string',
      realNameStatus: 'string',
      registrantName: 'string',
      registrantOrganization: 'string',
      registrantType: 'string',
      registrantUpdatingStatus: 'string',
      registrar: 'string',
      registrationDate: 'string',
      registrationDateLong: 'number',
      remark: 'string',
      requestId: 'string',
      resourceGroupId: 'string',
      tag: QueryDomainByInstanceIdResponseBodyTag,
      transferOutStatus: 'string',
      transferProhibitionLock: 'string',
      updateProhibitionLock: 'string',
      userId: 'string',
      zhRegistrantName: 'string',
      zhRegistrantOrganization: 'string',
    };
  }

  validate() {
    if(this.dnsList && typeof (this.dnsList as any).validate === 'function') {
      (this.dnsList as any).validate();
    }
    if(this.tag && typeof (this.tag as any).validate === 'function') {
      (this.tag as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

