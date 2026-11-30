// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoginTokenResponseBodyMfaTypeList extends $dara.Model {
  /**
   * @remarks
   * The MFA verification type.
   * 
   * @example
   * PHONE
   */
  name?: string;
  /**
   * @remarks
   * The value of the CurrentStage parameter after the MFA type is selected.
   * 
   * @example
   * MFABindV1
   */
  stage?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      stage: 'Stage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      stage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLoginTokenResponseBodyPasswordStrategy extends $dara.Model {
  /**
   * @remarks
   * The required password content.
   */
  tenantAlternativeChars?: string[];
  /**
   * @remarks
   * The required password length.
   * 
   * @example
   * 12
   */
  tenantPasswordLength?: number;
  static names(): { [key: string]: string } {
    return {
      tenantAlternativeChars: 'TenantAlternativeChars',
      tenantPasswordLength: 'TenantPasswordLength',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tenantAlternativeChars: { 'type': 'array', 'itemType': 'string' },
      tenantPasswordLength: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tenantAlternativeChars)) {
      $dara.Model.validateArray(this.tenantAlternativeChars);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLoginTokenResponseBodyRiskVerifyInfo extends $dara.Model {
  /**
   * @remarks
   * The email address used for identity verification.
   * 
   * @example
   * ppas***@aliyun.com
   */
  email?: string;
  /**
   * @remarks
   * The lock duration. Unit: seconds.
   * 
   * @example
   * 12000
   */
  lastLockDuration?: number;
  /**
   * @remarks
   * Indicates whether the user is locked.
   * 
   * @example
   * true
   */
  locked?: boolean;
  /**
   * @remarks
   * The mobile phone number used for identity verification.
   * 
   * @example
   * 138****1111
   */
  phone?: string;
  static names(): { [key: string]: string } {
    return {
      email: 'Email',
      lastLockDuration: 'LastLockDuration',
      locked: 'Locked',
      phone: 'Phone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      email: 'string',
      lastLockDuration: 'number',
      locked: 'boolean',
      phone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLoginTokenResponseBodyTenantInfos extends $dara.Model {
  /**
   * @remarks
   * The network connectivity type of the client.
   * 
   * @example
   * INTERNET
   */
  accessType?: string;
  /**
   * @remarks
   * The enterprise ID.
   * 
   * @example
   * Up830***
   */
  tenantAlias?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      tenantAlias: 'TenantAlias',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      tenantAlias: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLoginTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The network connectivity type of the client.
   * 
   * @example
   * INTERNET
   */
  accessType?: string;
  /**
   * @remarks
   * The account type, which can be a convenience account or an AD domain account.
   * 
   * @example
   * ad
   */
  accountType?: string;
  /**
   * @remarks
   * The AD office network address.
   * 
   * @example
   * easthp***.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The email address of the user. It is returned along with the LoginToken after logon.
   * 
   * - If the account is a convenience account, the email address specified when the convenience account was created is returned.
   * - If the account is an AD domain account, the email address is returned in the following format: username@AD domain name.
   * 
   * @example
   * alice***@example.com
   */
  email?: string;
  /**
   * @remarks
   * The username of the convenience account or the AD username.
   * 
   * @example
   * alice
   */
  endUserId?: string;
  /**
   * @remarks
   * The configuration ID of the identity source to which the user belongs.
   * 
   * @example
   * idp-7ttvs4ove8bo5***
   */
  idpId?: string;
  /**
   * @remarks
   * > This parameter is not publicly available.
   * 
   * @example
   * edu
   */
  industry?: string;
  /**
   * @remarks
   * The token used to keep the user logged on. If the logon is successful and the user enables the keep logged on option, the operation returns the `KeepAliveToken`. If the keep logged on option is not enabled, an empty value is returned.
   * 
   * @example
   * 006YwvYMsesWWsDBZnVB+Wq9AvJDVIqOY3YCktvtb7+KxMb3ClnNlV8+l/knhZYrXUmeP06IzkjF+IgcZ3vZKOyMprDyFHjCy1r27FRE/U7+geWCl8iQ+yF8GaCRHfJEkC2+ROs93HkT4tfHxyY1J8W7O7ZQGUC/cdCvm+cCP6FIy73IUuPuVR6PcKYXIp***
   */
  keepAliveToken?: string;
  /**
   * @remarks
   * The properties of the convenience account. If the account is an AD domain account, an empty value is returned.
   * 
   * @example
   * test:wuying
   */
  label?: string;
  /**
   * @remarks
   * The logon token.
   * 
   * @example
   * v185fdd7f6d39fa7861981639366085772e150a390a5bb7b43c4e62440d94fc392b945770e1596cebe90085ce0af4d****
   */
  loginToken?: string;
  /**
   * @remarks
   * The available MFA verification types when MFA verification is triggered.
   */
  mfaTypeList?: GetLoginTokenResponseBodyMfaTypeList[];
  /**
   * @remarks
   * The expected next stage. For example, if the administrator enables MFA authentication in the Wuying Workspace Enterprise Edition console, after the username and password authentication is passed (that is, after the `ADPassword` stage), this parameter returns `MFAVerify`, indicating that MFA authentication is required.
   * 
   * > For more information about each authentication stage, see the metric description of the `CurrentStage` request parameter in this operation.
   * 
   * @example
   * MFABind
   */
  nextStage?: string;
  /**
   * @remarks
   * The nickname of the user.
   * 
   * @example
   * user-001
   */
  nickName?: string;
  /**
   * @remarks
   * The office network information corresponding to the AD after AD logon.
   */
  officeSites?: string[];
  /**
   * @remarks
   * The password policy.
   */
  passwordStrategy?: GetLoginTokenResponseBodyPasswordStrategy;
  /**
   * @remarks
   * The mobile phone number of the convenience account. If the account is an AD domain account, an empty value is returned.
   * 
   * @example
   * 1826717****
   */
  phone?: string;
  /**
   * @remarks
   * > This parameter is not publicly available.
   */
  props?: { [key: string]: string };
  /**
   * @remarks
   * The QR code of the secret key used to attach a virtual MFA device. Base64 encoding is used. This parameter can be empty and is used in the `MFABind` stage.
   * 
   * > For more information about each authentication stage, see the metric description of the `CurrentStage` request parameter in this operation.
   * 
   * @example
   * 5OCLLKKOJU5HPBX66H3QCTWY******
   */
  qrCodePng?: string;
  /**
   * @remarks
   * The reason for logon failure.
   * 
   * @example
   * PasswordExpired
   */
  reason?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EEA72491-B731-53D6-83ED-209769D6****
   */
  requestId?: string;
  /**
   * @remarks
   * The information related to logon risk identification. If a risk is detected, identity verification is required through the returned email address or mobile phone number.
   * Call the `SendVerifyCode` operation to send a verification code to the returned mobile phone number or email address, and then call the `GetLoginToken` operation with the `CurrentStage` parameter set to `VerifyForRisk` to verify the identity.
   */
  riskVerifyInfo?: GetLoginTokenResponseBodyRiskVerifyInfo;
  /**
   * @remarks
   * The secret key used to attach a virtual MFA device. This parameter is used in the `MFABind` stage.
   * 
   * > For more information about each authentication stage, see the metric description of the `CurrentStage` request parameter in this operation.
   * 
   * @example
   * 4JZNSDHDM3T6AZ4G2O5OWXBLLE4P****
   */
  secret?: string;
  /**
   * @remarks
   * The session ID. This parameter is returned only when the GetLoginToken operation is called for the first time in the same session. If multiple authentications are required, this parameter must be passed in subsequent stages.
   * 
   * @example
   * cc15c91c-821b-4edd-9af2-6df66cc****
   */
  sessionId?: string;
  /**
   * @remarks
   * The name of the enterprise identifier for logon.
   * 
   * @example
   * Rq201***
   */
  tenantAlias?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID. This parameter is used for hardware terminal identification.
   * 
   * @example
   * 13747924304****
   */
  tenantId?: number;
  /**
   * @remarks
   * The enterprise ID information. In the mobile phone number logon scenario, a single mobile phone number may be authorized to log on to multiple enterprise IDs. In this case, you must pass `CurrentState:PhoneVerifyTenantSelect` to select one of the enterprise IDs for logon.
   */
  tenantInfos?: GetLoginTokenResponseBodyTenantInfos[];
  /**
   * @remarks
   * The VPC region ID. This parameter is used for private network logon.
   * 
   * @example
   * cn-beijing
   */
  vpcRegionId?: string;
  /**
   * @remarks
   * > This parameter is not publicly available.
   * 
   * @example
   * Windowed
   */
  windowDisplayMode?: string;
  /**
   * @remarks
   * The globally unique ID of the user.
   * 
   * @example
   * 0aba1403b337a***
   */
  wyId?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      accountType: 'AccountType',
      adDomain: 'AdDomain',
      email: 'Email',
      endUserId: 'EndUserId',
      idpId: 'IdpId',
      industry: 'Industry',
      keepAliveToken: 'KeepAliveToken',
      label: 'Label',
      loginToken: 'LoginToken',
      mfaTypeList: 'MfaTypeList',
      nextStage: 'NextStage',
      nickName: 'NickName',
      officeSites: 'OfficeSites',
      passwordStrategy: 'PasswordStrategy',
      phone: 'Phone',
      props: 'Props',
      qrCodePng: 'QrCodePng',
      reason: 'Reason',
      requestId: 'RequestId',
      riskVerifyInfo: 'RiskVerifyInfo',
      secret: 'Secret',
      sessionId: 'SessionId',
      tenantAlias: 'TenantAlias',
      tenantId: 'TenantId',
      tenantInfos: 'TenantInfos',
      vpcRegionId: 'VpcRegionId',
      windowDisplayMode: 'WindowDisplayMode',
      wyId: 'WyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      accountType: 'string',
      adDomain: 'string',
      email: 'string',
      endUserId: 'string',
      idpId: 'string',
      industry: 'string',
      keepAliveToken: 'string',
      label: 'string',
      loginToken: 'string',
      mfaTypeList: { 'type': 'array', 'itemType': GetLoginTokenResponseBodyMfaTypeList },
      nextStage: 'string',
      nickName: 'string',
      officeSites: { 'type': 'array', 'itemType': 'string' },
      passwordStrategy: GetLoginTokenResponseBodyPasswordStrategy,
      phone: 'string',
      props: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      qrCodePng: 'string',
      reason: 'string',
      requestId: 'string',
      riskVerifyInfo: GetLoginTokenResponseBodyRiskVerifyInfo,
      secret: 'string',
      sessionId: 'string',
      tenantAlias: 'string',
      tenantId: 'number',
      tenantInfos: { 'type': 'array', 'itemType': GetLoginTokenResponseBodyTenantInfos },
      vpcRegionId: 'string',
      windowDisplayMode: 'string',
      wyId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.mfaTypeList)) {
      $dara.Model.validateArray(this.mfaTypeList);
    }
    if(Array.isArray(this.officeSites)) {
      $dara.Model.validateArray(this.officeSites);
    }
    if(this.passwordStrategy && typeof (this.passwordStrategy as any).validate === 'function') {
      (this.passwordStrategy as any).validate();
    }
    if(this.props) {
      $dara.Model.validateMap(this.props);
    }
    if(this.riskVerifyInfo && typeof (this.riskVerifyInfo as any).validate === 'function') {
      (this.riskVerifyInfo as any).validate();
    }
    if(Array.isArray(this.tenantInfos)) {
      $dara.Model.validateArray(this.tenantInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

