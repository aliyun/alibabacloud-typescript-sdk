// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCloudAccountResponseBodyCloudAccountCloudAccountHealthCheckResultErrorReason extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * AuthenticationFail.NoPermission
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * There is no permission.
   */
  errorMessage?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBodyCloudAccountCloudAccountHealthCheckResult extends $dara.Model {
  /**
   * @remarks
   * The error reason. This field returns a value when the health check status is unhealthy.
   */
  errorReason?: GetCloudAccountResponseBodyCloudAccountCloudAccountHealthCheckResultErrorReason;
  /**
   * @remarks
   * The last check time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1649830226000
   */
  lastCheckTime?: number;
  /**
   * @remarks
   * The health check result of the cloud account. Valid values:
   * 
   * - success: Success
   * - failed: Failed
   * 
   * @example
   * success
   */
  result?: string;
  static names(): { [key: string]: string } {
    return {
      errorReason: 'ErrorReason',
      lastCheckTime: 'LastCheckTime',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorReason: GetCloudAccountResponseBodyCloudAccountCloudAccountHealthCheckResultErrorReason,
      lastCheckTime: 'number',
      result: 'string',
    };
  }

  validate() {
    if(this.errorReason && typeof (this.errorReason as any).validate === 'function') {
      (this.errorReason as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBodyCloudAccountCloudAccountOwner extends $dara.Model {
  /**
   * @remarks
   * The user IDs of the owners. If not configured, an empty array is returned.
   */
  userIds?: string[];
  static names(): { [key: string]: string } {
    return {
      userIds: 'UserIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.userIds)) {
      $dara.Model.validateArray(this.userIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBodyCloudAccountCloudAccountProviderConfig extends $dara.Model {
  /**
   * @remarks
   * The audience identifier.
   * 
   * @example
   * urn:cloud:idaas:sts:xxx:xxx
   */
  audience?: string;
  /**
   * @remarks
   * The authorization server ID.
   * 
   * @example
   * iauths_system
   */
  authorizationServerId?: string;
  /**
   * @remarks
   * The issuer.
   * 
   * @example
   * https://xxxxx.aliyunidaas.com/api/v2/iauths_system/oauth2
   */
  issuer?: string;
  /**
   * @remarks
   * The signature verification public key endpoint.
   * 
   * @example
   * https://xxxxx.aliyunidaas.com/api/v2/iauths_system/oauth2/jwks
   */
  oidcJwksEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      audience: 'Audience',
      authorizationServerId: 'AuthorizationServerId',
      issuer: 'Issuer',
      oidcJwksEndpoint: 'OidcJwksEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audience: 'string',
      authorizationServerId: 'string',
      issuer: 'string',
      oidcJwksEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBodyCloudAccountPrivilegeHostingError extends $dara.Model {
  /**
   * @remarks
   * The error code of the failure.
   * 
   * @example
   * Error
   */
  errorCode?: string;
  /**
   * @remarks
   * The failure message.
   * 
   * @example
   * test message
   */
  errorMessage?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBodyCloudAccountUserSsoError extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UserSso.PrepareFailed
   */
  code?: string;
  /**
   * @remarks
   * The error cause.
   * 
   * @example
   * Failed to prepare the user SSO application. Retry preparation.
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBodyCloudAccount extends $dara.Model {
  /**
   * @remarks
   * The external unique identifier of the cloud account.
   * 
   * @example
   * 1234567
   */
  cloudAccountExternalId?: string;
  /**
   * @remarks
   * The health status of the cloud account. Valid values:
   * - healthy: Healthy
   * - unhealthy: Unhealthy
   * - unknown: Unknown
   * 
   * @example
   * healthy
   */
  cloudAccountHealth?: string;
  /**
   * @remarks
   * The health check result of the cloud account.
   */
  cloudAccountHealthCheckResult?: GetCloudAccountResponseBodyCloudAccountCloudAccountHealthCheckResult;
  /**
   * @remarks
   * The cloud account ID.
   * 
   * @example
   * ca_01kmegjc11qa1txxxxx
   */
  cloudAccountId?: string;
  /**
   * @remarks
   * The cloud account name.
   * 
   * @example
   * cloud_accout_xxxx
   */
  cloudAccountName?: string;
  /**
   * @remarks
   * The approval owner of the cloud account.
   */
  cloudAccountOwner?: GetCloudAccountResponseBodyCloudAccountCloudAccountOwner;
  /**
   * @remarks
   * The identity provider configuration information.
   */
  cloudAccountProviderConfig?: GetCloudAccountResponseBodyCloudAccountCloudAccountProviderConfig;
  /**
   * @remarks
   * The identity provider name.
   * 
   * @example
   * idaas-eiam-oidc-provider
   */
  cloudAccountProviderName?: string;
  /**
   * @remarks
   * The cloud account site. Valid values:
   * - china_mainland: The Chinese mainland
   * - global: Global
   * 
   * @example
   * china_mainland
   */
  cloudAccountSite?: string;
  /**
   * @remarks
   * The cloud account type. Valid values:
   * 
   * - alibaba_cloud: Alibaba Cloud
   * 
   * @example
   * alibaba_cloud
   */
  cloudAccountVendorType?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1649830225000
   */
  createTime?: number;
  /**
   * @remarks
   * The cloud account description.
   * 
   * @example
   * cloud_accout_description
   */
  description?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of associated privilege application IDs.
   */
  privilegeApplicationIds?: string[];
  /**
   * @remarks
   * The cause of the privilege hosting or removal failure.
   */
  privilegeHostingError?: GetCloudAccountResponseBodyCloudAccountPrivilegeHostingError;
  /**
   * @remarks
   * The hosting state of the cloud account. Default value: hosting_unmanaged. Valid values:
   * - hosting_unmanaged: Unmanaged. The cloud account has not initiated hosting and is in the initial state.
   * - hosting_pending: Hosting. The hosting task is submitted and being executed asynchronously. Wait for the hosting process to complete to enter the final state.
   * - hosting_completed: Hosting completed. The hosting process of the cloud account is executed successfully, and the related permission templates and hosting bindings have taken effect.
   * - hosting_failed: Hosting failed. The hosting process encounters an exception. You can view the cause of the failure and initiate hosting again.
   * - hosting_removing: Removing. The task to remove hosting is submitted and being executed asynchronously. Wait for the removal process to complete to enter the final state.
   * - hosting_remove_failed: Removal failed. The process to remove hosting encounters an exception. You can view the cause of the failure and initiate removal again.
   * 
   * @example
   * hosting_unmanaged
   */
  privilegeHostingState?: string;
  /**
   * @remarks
   * The privilege switch status. Valid values:
   * - enabled: Enabled. The resource is in an active state and can be used normally.
   * - disabled: Disabled. The resource is in a stopped state and no longer takes effect. You can re-enable it to restore the resource.
   * 
   * @example
   * enabled
   */
  privilegeStatus?: string;
  /**
   * @remarks
   * The last update time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1649830227000
   */
  updateTime?: number;
  /**
   * @remarks
   * The user SSO operation error.
   */
  userSsoError?: GetCloudAccountResponseBodyCloudAccountUserSsoError;
  /**
   * @remarks
   * The user SSO accessed state. Valid values: init (Not prepared), preparing (Preparing), prepared (Prepared), prepare_failed (Preparation failed), enabling (Enabling), enabled (Enabled), enable_failed (Enabling failed), disabled (Disabled), rolling_back (In backoff), and rollback_failed (Backoff failed). Call GetCloudAccount to query the asynchronous result.
   * 
   * @example
   * prepare_failed
   */
  userSsoStatus?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccountExternalId: 'CloudAccountExternalId',
      cloudAccountHealth: 'CloudAccountHealth',
      cloudAccountHealthCheckResult: 'CloudAccountHealthCheckResult',
      cloudAccountId: 'CloudAccountId',
      cloudAccountName: 'CloudAccountName',
      cloudAccountOwner: 'CloudAccountOwner',
      cloudAccountProviderConfig: 'CloudAccountProviderConfig',
      cloudAccountProviderName: 'CloudAccountProviderName',
      cloudAccountSite: 'CloudAccountSite',
      cloudAccountVendorType: 'CloudAccountVendorType',
      createTime: 'CreateTime',
      description: 'Description',
      instanceId: 'InstanceId',
      privilegeApplicationIds: 'PrivilegeApplicationIds',
      privilegeHostingError: 'PrivilegeHostingError',
      privilegeHostingState: 'PrivilegeHostingState',
      privilegeStatus: 'PrivilegeStatus',
      updateTime: 'UpdateTime',
      userSsoError: 'UserSsoError',
      userSsoStatus: 'UserSsoStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccountExternalId: 'string',
      cloudAccountHealth: 'string',
      cloudAccountHealthCheckResult: GetCloudAccountResponseBodyCloudAccountCloudAccountHealthCheckResult,
      cloudAccountId: 'string',
      cloudAccountName: 'string',
      cloudAccountOwner: GetCloudAccountResponseBodyCloudAccountCloudAccountOwner,
      cloudAccountProviderConfig: GetCloudAccountResponseBodyCloudAccountCloudAccountProviderConfig,
      cloudAccountProviderName: 'string',
      cloudAccountSite: 'string',
      cloudAccountVendorType: 'string',
      createTime: 'number',
      description: 'string',
      instanceId: 'string',
      privilegeApplicationIds: { 'type': 'array', 'itemType': 'string' },
      privilegeHostingError: GetCloudAccountResponseBodyCloudAccountPrivilegeHostingError,
      privilegeHostingState: 'string',
      privilegeStatus: 'string',
      updateTime: 'number',
      userSsoError: GetCloudAccountResponseBodyCloudAccountUserSsoError,
      userSsoStatus: 'string',
    };
  }

  validate() {
    if(this.cloudAccountHealthCheckResult && typeof (this.cloudAccountHealthCheckResult as any).validate === 'function') {
      (this.cloudAccountHealthCheckResult as any).validate();
    }
    if(this.cloudAccountOwner && typeof (this.cloudAccountOwner as any).validate === 'function') {
      (this.cloudAccountOwner as any).validate();
    }
    if(this.cloudAccountProviderConfig && typeof (this.cloudAccountProviderConfig as any).validate === 'function') {
      (this.cloudAccountProviderConfig as any).validate();
    }
    if(Array.isArray(this.privilegeApplicationIds)) {
      $dara.Model.validateArray(this.privilegeApplicationIds);
    }
    if(this.privilegeHostingError && typeof (this.privilegeHostingError as any).validate === 'function') {
      (this.privilegeHostingError as any).validate();
    }
    if(this.userSsoError && typeof (this.userSsoError as any).validate === 'function') {
      (this.userSsoError as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAccountResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cloud account details.
   */
  cloudAccount?: GetCloudAccountResponseBodyCloudAccount;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0441BD79-92F3-53AA-8657-F8CE4A2B912A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccount: 'CloudAccount',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccount: GetCloudAccountResponseBodyCloudAccount,
      requestId: 'string',
    };
  }

  validate() {
    if(this.cloudAccount && typeof (this.cloudAccount as any).validate === 'function') {
      (this.cloudAccount as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

