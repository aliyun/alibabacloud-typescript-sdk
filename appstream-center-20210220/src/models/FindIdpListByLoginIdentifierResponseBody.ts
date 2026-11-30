// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class FindIdpListByLoginIdentifierResponseBodyIdpInfos extends $dara.Model {
  /**
   * @remarks
   * The account type.
   * 
   * @example
   * simple
   */
  accountType?: string;
  /**
   * @remarks
   * The cookies that the client needs to write to the application to implement in-app single sign-on by using cookies.
   * 
   * @example
   * null
   */
  cookies?: string;
  /**
   * @remarks
   * The configuration ID of the identity provider to which the user belongs.
   * 
   * @example
   * idp-hlyexfvwert9m8****
   */
  idpId?: string;
  /**
   * @remarks
   * The name of the user identity provider.
   * 
   * @example
   * DingTalk
   */
  idpName?: string;
  /**
   * @remarks
   * The English name.
   * 
   * @example
   * wy-simple
   */
  idpNameEN?: string;
  /**
   * @remarks
   * The resource provider to which the application belongs.
   * 
   * @example
   * DingTalk
   */
  idpProvider?: string;
  /**
   * @remarks
   * Specifies whether to redirect to the browser for logon.
   * 
   * @example
   * true
   */
  jumpSwitch?: string;
  /**
   * @remarks
   * The SSO protocol type.
   * 
   * @example
   * SAML
   */
  ssoProtocol?: string;
  /**
   * @remarks
   * The SSO service URL.
   */
  ssoServiceUrl?: string;
  static names(): { [key: string]: string } {
    return {
      accountType: 'AccountType',
      cookies: 'Cookies',
      idpId: 'IdpId',
      idpName: 'IdpName',
      idpNameEN: 'IdpNameEN',
      idpProvider: 'IdpProvider',
      jumpSwitch: 'JumpSwitch',
      ssoProtocol: 'SsoProtocol',
      ssoServiceUrl: 'SsoServiceUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountType: 'string',
      cookies: 'string',
      idpId: 'string',
      idpName: 'string',
      idpNameEN: 'string',
      idpProvider: 'string',
      jumpSwitch: 'string',
      ssoProtocol: 'string',
      ssoServiceUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FindIdpListByLoginIdentifierResponseBodyOfficeSiteInfo extends $dara.Model {
  /**
   * @remarks
   * The allowed network connectivity for the client.
   * 
   * @example
   * INTERNET
   */
  accessType?: string;
  /**
   * @remarks
   * The office network ID.
   * 
   * @example
   * cn-shanghai+dir-448204****
   */
  officeSiteId?: string;
  /**
   * @remarks
   * Specifies whether to prefer VPC access.
   * 
   * @example
   * true
   */
  preferVpcAccess?: boolean;
  /**
   * @remarks
   * The BID of the account to which the office network belongs.
   * 
   * @example
   * 26842
   */
  providerId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The SSO service URL.
   */
  ssoServiceUrl?: string;
  /**
   * @remarks
   * The VPC access address.
   * 
   * @example
   * db.example.com
   */
  vpcAccessAddress?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      officeSiteId: 'OfficeSiteId',
      preferVpcAccess: 'PreferVpcAccess',
      providerId: 'ProviderId',
      regionId: 'RegionId',
      ssoServiceUrl: 'SsoServiceUrl',
      vpcAccessAddress: 'VpcAccessAddress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      officeSiteId: 'string',
      preferVpcAccess: 'boolean',
      providerId: 'string',
      regionId: 'string',
      ssoServiceUrl: 'string',
      vpcAccessAddress: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FindIdpListByLoginIdentifierResponseBodyTenantAliasInfo extends $dara.Model {
  /**
   * @remarks
   * The allowed network connectivity for the client.
   * 
   * @example
   * INTERNET
   */
  accessType?: string;
  /**
   * @remarks
   * Specifies whether to use ciphertext parameters for logon.
   * 
   * @example
   * false
   */
  isLoginByCipherParam?: string;
  /**
   * @remarks
   * Specifies whether to prefer VPC access.
   * 
   * @example
   * true
   */
  preferVpcAccess?: boolean;
  /**
   * @remarks
   * The enterprise identifier.
   * 
   * @example
   * Or09****
   */
  tenantAlias?: string;
  /**
   * @remarks
   * The VPC access address.
   * 
   * @example
   * client.example.com
   */
  vpcAccessAddress?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      isLoginByCipherParam: 'IsLoginByCipherParam',
      preferVpcAccess: 'PreferVpcAccess',
      tenantAlias: 'TenantAlias',
      vpcAccessAddress: 'VpcAccessAddress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      isLoginByCipherParam: 'string',
      preferVpcAccess: 'boolean',
      tenantAlias: 'string',
      vpcAccessAddress: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FindIdpListByLoginIdentifierResponseBody extends $dara.Model {
  /**
   * @remarks
   * The identity provider information.
   */
  idpInfos?: FindIdpListByLoginIdentifierResponseBodyIdpInfos[];
  /**
   * @remarks
   * The queried office network information.
   */
  officeSiteInfo?: FindIdpListByLoginIdentifierResponseBodyOfficeSiteInfo;
  /**
   * @remarks
   * The central service request URL, used for service high availability scenarios.
   */
  popRegionConfig?: { [key: string]: string };
  /**
   * @remarks
   * The site to which the account belongs.
   * 
   * @example
   * cn_hangzhou
   */
  profileRegion?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * AD2D0761-1FE5-549D-B169-D3F8D19C****
   */
  requestId?: string;
  /**
   * @remarks
   * The enterprise identifier information.
   */
  tenantAliasInfo?: FindIdpListByLoginIdentifierResponseBodyTenantAliasInfo;
  static names(): { [key: string]: string } {
    return {
      idpInfos: 'IdpInfos',
      officeSiteInfo: 'OfficeSiteInfo',
      popRegionConfig: 'PopRegionConfig',
      profileRegion: 'ProfileRegion',
      requestId: 'RequestId',
      tenantAliasInfo: 'TenantAliasInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      idpInfos: { 'type': 'array', 'itemType': FindIdpListByLoginIdentifierResponseBodyIdpInfos },
      officeSiteInfo: FindIdpListByLoginIdentifierResponseBodyOfficeSiteInfo,
      popRegionConfig: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      profileRegion: 'string',
      requestId: 'string',
      tenantAliasInfo: FindIdpListByLoginIdentifierResponseBodyTenantAliasInfo,
    };
  }

  validate() {
    if(Array.isArray(this.idpInfos)) {
      $dara.Model.validateArray(this.idpInfos);
    }
    if(this.officeSiteInfo && typeof (this.officeSiteInfo as any).validate === 'function') {
      (this.officeSiteInfo as any).validate();
    }
    if(this.popRegionConfig) {
      $dara.Model.validateMap(this.popRegionConfig);
    }
    if(this.tenantAliasInfo && typeof (this.tenantAliasInfo as any).validate === 'function') {
      (this.tenantAliasInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

