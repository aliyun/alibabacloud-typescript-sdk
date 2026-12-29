// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIdentityProviderResponseBodyDataConfiguration extends $dara.Model {
  /**
   * @remarks
   * HTTP-Redirect or HTTP-POST. Required for manual entry. The query returns the short name.
   * 
   * @example
   * HTTP-Redirect
   */
  bindingType?: string;
  /**
   * @remarks
   * Required for manual entry. It must be non-empty and up to 2,048 characters in length. The existing configuration does not support replacement. It is different from our Entity ID queried by the SP.
   * 
   * @example
   * https://idp.example.com/entity
   */
  entityId?: string;
  /**
   * @remarks
   * The actual Just-In-Time (JIT) automatic user creation status for SAML first logon. A value of Enabled indicates that JIT automatic creation is enabled. A value of Disabled indicates shutdown. Query this status by calling GetIdentityProvider. If this field is not returned in the update response, do not assume that JIT is shutdown.
   * 
   * @example
   * Enabled
   */
  jitProvisionStatus?: string;
  /**
   * @remarks
   * Required for manual entry. It must be an absolute HTTPS URL and must not contain user credentials or fragments.
   * 
   * @example
   * https://idp.example.com/sso
   */
  loginUrl?: string;
  /**
   * @remarks
   * The actual switch value. Valid values: Enabled and Disabled. This value is not equivalent to the expected loginEnabled value saved in AC.
   * 
   * @example
   * Enabled
   */
  ssoStatus?: string;
  static names(): { [key: string]: string } {
    return {
      bindingType: 'bindingType',
      entityId: 'entityId',
      jitProvisionStatus: 'jitProvisionStatus',
      loginUrl: 'loginUrl',
      ssoStatus: 'ssoStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindingType: 'string',
      entityId: 'string',
      jitProvisionStatus: 'string',
      loginUrl: 'string',
      ssoStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIdentityProviderResponseBodyDataOidc extends $dara.Model {
  /**
   * @remarks
   * The authorization endpoint.
   * 
   * @example
   * https://idp.example.com/authorize
   */
  authorizationEndpoint?: string;
  /**
   * @remarks
   * The client authentication method.
   * 
   * @example
   * client_secret_post
   */
  clientAuthMethod?: string;
  /**
   * @remarks
   * The client ID of the external IdP.
   * 
   * @example
   * example-client
   */
  clientId?: string;
  /**
   * @remarks
   * The OIDC discovery endpoint.
   * 
   * @example
   * https://idp.example.com/.well-known/openid-configuration
   */
  discoveryEndpoint?: string;
  /**
   * @remarks
   * The issuer identifier of the OIDC identity provider. This value must match the iss claim in the ID token.
   * 
   * @example
   * https://idp.example.com
   */
  issuer?: string;
  /**
   * @remarks
   * The saved Just-In-Time (JIT) switch for automatic creation of users upon OIDC first logon. A value of true indicates that the switch is enabled. A value of false indicates that the switch is disabled. Call GetIdentityProvider to query oidcConfiguration.jitProvisionStatus and confirm whether the configuration takes effect.
   * 
   * @example
   * true
   */
  jitProvisionEnabled?: boolean;
  /**
   * @remarks
   * The JWKS URI.
   * 
   * @example
   * https://idp.example.com/jwks
   */
  jwksUri?: string;
  /**
   * @remarks
   * Specifies whether to enable Proof Key for Code Exchange (PKCE).
   * 
   * @example
   * true
   */
  pkceRequired?: boolean;
  /**
   * @remarks
   * The list of scopes for the OIDC logon request. The list must include openid. You can add profile and email as needed.
   * 
   * @example
   * ["openid","profile","email"]
   */
  scopes?: string[];
  /**
   * @remarks
   * The claim associated with the logon user.
   * 
   * @example
   * oid
   */
  ssoMappingClaim?: string;
  /**
   * @remarks
   * The token endpoint.
   * 
   * @example
   * https://idp.example.com/token
   */
  tokenEndpoint?: string;
  /**
   * @remarks
   * The UserInfo endpoint.
   * 
   * @example
   * https://idp.example.com/userinfo
   */
  userinfoEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      authorizationEndpoint: 'authorizationEndpoint',
      clientAuthMethod: 'clientAuthMethod',
      clientId: 'clientId',
      discoveryEndpoint: 'discoveryEndpoint',
      issuer: 'issuer',
      jitProvisionEnabled: 'jitProvisionEnabled',
      jwksUri: 'jwksUri',
      pkceRequired: 'pkceRequired',
      scopes: 'scopes',
      ssoMappingClaim: 'ssoMappingClaim',
      tokenEndpoint: 'tokenEndpoint',
      userinfoEndpoint: 'userinfoEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizationEndpoint: 'string',
      clientAuthMethod: 'string',
      clientId: 'string',
      discoveryEndpoint: 'string',
      issuer: 'string',
      jitProvisionEnabled: 'boolean',
      jwksUri: 'string',
      pkceRequired: 'boolean',
      scopes: { 'type': 'array', 'itemType': 'string' },
      ssoMappingClaim: 'string',
      tokenEndpoint: 'string',
      userinfoEndpoint: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.scopes)) {
      $dara.Model.validateArray(this.scopes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIdentityProviderResponseBodyDataSaml extends $dara.Model {
  /**
   * @remarks
   * HTTP-Redirect or HTTP-POST. Required for manual entry. The query returns the short name.
   * 
   * @example
   * HTTP-Redirect
   */
  bindingType?: string;
  /**
   * @remarks
   * Required for manual entry. It must be non-empty and up to 2,048 characters in length. The existing configuration does not support replacement. It is different from our Entity ID queried by the SP.
   * 
   * @example
   * https://idp.example.com/entity
   */
  entityId?: string;
  /**
   * @remarks
   * The saved Just-In-Time (JIT) switch for automatic creation of users upon SAML first logon. A value of true indicates that the switch is enabled. A value of false indicates that the switch is disabled. Call GetIdentityProvider to query configuration.jitProvisionStatus and confirm whether the configuration takes effect.
   * 
   * @example
   * true
   */
  jitProvisionEnabled?: boolean;
  /**
   * @remarks
   * Required for manual entry. It must be an absolute HTTPS URL and must not contain user credentials or fragments.
   * 
   * @example
   * https://idp.example.com/sso
   */
  loginUrl?: string;
  /**
   * @remarks
   * Required for manual entry. It must be a non-empty array using PEM X.509 certificate text. The current validity period is verified. Up to two certificates are allowed after deduplication.
   * 
   * @example
   * ["-----BEGIN CERTIFICATE-----\\nMIICwDCCAaigAwIBAgIULlsHLfcADyBax5ZtFlj+YGzZVo0wDQYJKoZIhvcNAQEL\\nBQAwGjEYMBYGA1UEAwwPaWRwLmV4YW1wbGUuY29tMB4XDTI2MDEwMTAwMDAwMFoX\\nDTM2MDEwMTAwMDAwMFowGjEYMBYGA1UEAwwPaWRwLmV4YW1wbGUuY29tMIIBIjAN\\nBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAto0DN0W1CrPRzK9QZ9A1aApb4Lg8\\noGlp2c0PbN3LokXe/HzwxCMXx65IDnrenttxzTwp9BgUnUN/3LRzWaOL2UQ/vNYN\\nW9LFLkI1T64UPyI7eyi28YlALhb41xkYhEp7rz+MjqifBzVZeTDUxBYtbK2hAhbY\\nEL1+udwsXEx0KB7xuQ/rbI2OKeqAEAD1tfYg7T/SM2wrXNYhx+o1HtchM4/0I8Ok\\nkk27JQ4y3ofzC5sTySmFF1Y7XcpSd+5WSyazedhkAieo8AB01DkJV6nnKfH8sH0E\\nBsnH3FP8FhqCLrIeEkjX9B9OcIRLGjiZqx4u/ryW1QhMldnv+pFfNjWy/wIDAQAB\\nMA0GCSqGSIb3DQEBCwUAA4IBAQC1hSQG8AwtGOoX2gKBK4Hi5XBrBreij8WlLTUW\\nld0FINQ0Rg84f/27CjDthywj6wgxCesCuOVFhpxQa1UacsP/Gcai1aKABtLWImca\\nWECRYK5gDkwhTMFKM9mXA26hH1l4v/UR2iTpEK9H78egC4W7bs2LDTpPryuaNKTq\\nP2O0tMbNkAHB8yecz5LxHXnxadL9Egow25g2RClvpifWqDnuS9TSbKkIWLcPLjoc\\nJj2K9ILpBwhXiXi/BiSgyYTLiYvVvih9vX4s+hKGZNJc0j92YLiOHDF0XH1oxgdV\\njfTmRiedeb2VZJZElptD92z0AqFR7z2d5B+OqpPA2gjuMLV5\\n-----END CERTIFICATE-----"]
   */
  x509Certificates?: string[];
  static names(): { [key: string]: string } {
    return {
      bindingType: 'bindingType',
      entityId: 'entityId',
      jitProvisionEnabled: 'jitProvisionEnabled',
      loginUrl: 'loginUrl',
      x509Certificates: 'x509Certificates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindingType: 'string',
      entityId: 'string',
      jitProvisionEnabled: 'boolean',
      loginUrl: 'string',
      x509Certificates: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.x509Certificates)) {
      $dara.Model.validateArray(this.x509Certificates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIdentityProviderResponseBodyDataSyncScope extends $dara.Model {
  /**
   * @remarks
   * For SelectedDepartments, it must contain at least one non-empty department ID, which should be obtained from ListIdentityProviderDepartments. For AllAuthorized, pass an empty array or omit it.
   * 
   * @example
   * ["10001"]
   */
  departmentIds?: string[];
  /**
   * @remarks
   * AllAuthorized: the full authorization scope, subject to the application directory authorization limits. SelectedDepartments: the selected departments and all their sub-departments. When you explicitly submit syncScope, you must provide a valid mode, which is verified by the backend.
   * 
   * @example
   * SelectedDepartments
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      departmentIds: 'departmentIds',
      mode: 'mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      departmentIds: { 'type': 'array', 'itemType': 'string' },
      mode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.departmentIds)) {
      $dara.Model.validateArray(this.departmentIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIdentityProviderResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The actual upstream configuration. The actual SAML configuration is read back on demand only by calling GetIdentityProvider. SCIM queries and preparations return the actual receiving status and URL.
   */
  configuration?: UpdateIdentityProviderResponseBodyDataConfiguration;
  /**
   * @remarks
   * The type of the external identity provider. DingTalk indicates DingTalk, Feishu indicates Lark, WeCom indicates WeCom, and CustomSSO indicates custom single sign-on.
   * 
   * @example
   * CustomSSO
   */
  identityProviderType?: string;
  /**
   * @remarks
   * The expected value of the currently saved logon switch. Disabling logon retains the existing SAML or OIDC configuration and does not disable SCIM. If an asynchronous update fails, this value alone cannot prove that the upstream configuration has taken effect.
   */
  loginEnabled?: boolean;
  /**
   * @remarks
   * The OIDC public configuration summary.
   */
  oidc?: UpdateIdentityProviderResponseBodyDataOidc;
  /**
   * @remarks
   * The logon protocol currently used by CustomSSO. Valid values: SAML and OIDC.
   * 
   * @example
   * SAML
   */
  protocol?: string;
  /**
   * @remarks
   * The SAML configuration for CustomSSO. Choose either metadataXml or the four manual entry fields: entityId, loginUrl, bindingType, and x509Certificates. If not submitted, the existing configuration is retained. DingTalk and Lark do not accept this field.
   */
  saml?: UpdateIdentityProviderResponseBodyDataSaml;
  /**
   * @remarks
   * The status of the identity source resource and logon configuration. A READY status in the CustomSSO shared pool does not mean that SAML is configured. Query operationStatus independently for SCIM operation results.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The expected value of the address book synchronization switch. To receive incremental events in WeCom, you must also configure an address book callback. Do not pass true when initializing CustomSSO. You can only update this value later by calling UpdateIdentityProviderSCIM, and determine the result based on operationStatus.
   */
  syncEnabled?: boolean;
  /**
   * @remarks
   * The saved synchronization scope for DingTalk or Lark. WeCom does not support department-specific synchronization. The default value for valid historical configurations is AllAuthorized. This field may not be returned for corrupted historical configurations.
   */
  syncScope?: UpdateIdentityProviderResponseBodyDataSyncScope;
  /**
   * @remarks
   * Required. The identifier of the target workspace. The request region must be the same as the region of the target workspace.
   * 
   * @example
   * ws-example
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      identityProviderType: 'identityProviderType',
      loginEnabled: 'loginEnabled',
      oidc: 'oidc',
      protocol: 'protocol',
      saml: 'saml',
      status: 'status',
      syncEnabled: 'syncEnabled',
      syncScope: 'syncScope',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: UpdateIdentityProviderResponseBodyDataConfiguration,
      identityProviderType: 'string',
      loginEnabled: 'boolean',
      oidc: UpdateIdentityProviderResponseBodyDataOidc,
      protocol: 'string',
      saml: UpdateIdentityProviderResponseBodyDataSaml,
      status: 'string',
      syncEnabled: 'boolean',
      syncScope: UpdateIdentityProviderResponseBodyDataSyncScope,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    if(this.oidc && typeof (this.oidc as any).validate === 'function') {
      (this.oidc as any).validate();
    }
    if(this.saml && typeof (this.saml as any).validate === 'function') {
      (this.saml as any).validate();
    }
    if(this.syncScope && typeof (this.syncScope as any).validate === 'function') {
      (this.syncScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIdentityProviderResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code. If the request fails, use this code in combination with the HTTP status code and the message to handle the error.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business result. For the result structure, refer to the response fields of this operation. For asynchronous write operations, the response indicates that the request is accepted, but does not guarantee that the background task is completed.
   */
  data?: UpdateIdentityProviderResponseBodyData;
  /**
   * @remarks
   * The processing status of the current request. This does not indicate the final result of the background task.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request acceptance or fault message. For asynchronous tasks, verify the task result by calling the corresponding query operation.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID. Retain this ID to correlate the current call and troubleshoot failures.
   * 
   * @example
   * request-example
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the current request is successful. A value of true indicates that the request is processed successfully. For asynchronous write operations, you must still query the task result.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: UpdateIdentityProviderResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

