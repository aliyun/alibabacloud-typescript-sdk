// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIdentityProviderRequestBodyMetadata extends $dara.Model {
  /**
   * @remarks
   * The identifier of the custom application used by WeCom. This parameter is required when creating a WeCom binding.
   * 
   * @example
   * 1000001
   */
  agentId?: string;
  /**
   * @remarks
   * The App ID of the Lark application. This parameter is required when the binding type is Feishu.
   * 
   * @example
   * cli_exampleappid01
   */
  appId?: string;
  /**
   * @remarks
   * The AppKey of the DingTalk application. This parameter is required when the binding type is DingTalk.
   * 
   * @example
   * dingexampleappkey01
   */
  appKey?: string;
  /**
   * @remarks
   * Required. The secret of the external identity provider application. This parameter is used only for writing and is not returned by query operations.
   * 
   * @example
   * example-app-secret
   */
  appSecret?: string;
  /**
   * @remarks
   * The signature verification token for the WeCom address book event server. This parameter is required when WeCom incremental synchronization is enabled. This is a sensitive input and is not echoed in the response.
   * 
   * @example
   * example-callback-token
   */
  callbackToken?: string;
  /**
   * @remarks
   * The secret for WeCom address book synchronization. This parameter is required when creating a WeCom binding. This is a sensitive input and is not echoed in the response.
   * 
   * @example
   * example-contact-sync-secret
   */
  contactSyncSecret?: string;
  /**
   * @remarks
   * The CorpId of the DingTalk enterprise. This parameter is required when the binding type is DingTalk.
   * 
   * @example
   * dingexamplecorpid01
   */
  corpId?: string;
  /**
   * @remarks
   * The 43-character message encryption key for the WeCom address book event server. This parameter is required when WeCom incremental synchronization is enabled. This is a sensitive input and is not echoed in the response.
   * 
   * @example
   * ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq
   */
  encodingAesKey?: string;
  /**
   * @remarks
   * The data encryption key for event subscription. The value must be consistent with the configuration in the external identity provider application. This parameter is used only for writing and is not returned by query operations.
   * 
   * @example
   * example-encrypt-key
   */
  encryptKey?: string;
  /**
   * @remarks
   * The HTTP or HTTPS address of the customer-built proxy used to call the WeCom API. This parameter is required when creating a WeCom binding.
   * 
   * @example
   * https://proxy.example.com
   */
  proxyUrl?: string;
  /**
   * @remarks
   * The verification token for event subscription. The value must be consistent with the configuration in the external identity provider application. This parameter is used only for writing and is not returned by query operations.
   * 
   * @example
   * example-verification-token
   */
  verificationToken?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      appId: 'appId',
      appKey: 'appKey',
      appSecret: 'appSecret',
      callbackToken: 'callbackToken',
      contactSyncSecret: 'contactSyncSecret',
      corpId: 'corpId',
      encodingAesKey: 'encodingAesKey',
      encryptKey: 'encryptKey',
      proxyUrl: 'proxyUrl',
      verificationToken: 'verificationToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appId: 'string',
      appKey: 'string',
      appSecret: 'string',
      callbackToken: 'string',
      contactSyncSecret: 'string',
      corpId: 'string',
      encodingAesKey: 'string',
      encryptKey: 'string',
      proxyUrl: 'string',
      verificationToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateIdentityProviderRequestBodySyncScope extends $dara.Model {
  /**
   * @remarks
   * When the mode is SelectedDepartments, the list must contain at least one non-empty department ID, which should be obtained from ListIdentityProviderDepartments. When the mode is AllAuthorized, pass an empty array or omit this parameter.
   * 
   * @example
   * ["10001"]
   */
  departmentIds?: string[];
  /**
   * @remarks
   * AllAuthorized: the full authorized scope, which is limited by the application address book authorization. SelectedDepartments: the selected departments and all their sub-departments. When explicitly submitting syncScope, you must provide a valid mode, which is verified by the backend.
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

export class CreateIdentityProviderRequestBody extends $dara.Model {
  /**
   * @remarks
   * The type of the external identity provider. Valid values: DingTalk and Feishu.
   * 
   * This parameter is required.
   * 
   * @example
   * DingTalk
   */
  identityProviderType?: string;
  /**
   * @remarks
   * Specifies whether to allow workspace users to log on through the external identity provider.
   */
  loginEnabled?: boolean;
  /**
   * @remarks
   * The application configuration of the external identity provider. When binding DingTalk, you must provide appKey, appSecret, and corpId. When binding Lark, you must provide appId and appSecret.
   */
  metadata?: CreateIdentityProviderRequestBodyMetadata;
  /**
   * @remarks
   * Specifies whether to enable organization member synchronization. When enabled, organization members are synchronized as workspace users by the external identity provider.
   */
  syncEnabled?: boolean;
  /**
   * @remarks
   * Controls the initial synchronization when DingTalk or Lark is bound. If omitted or set to null, the default value is true. If set to false, only the configuration is saved, and synchronization is explicitly triggered later. CustomSSO does not use the vendor pull channel.
   */
  syncOnBind?: boolean;
  /**
   * @remarks
   * Follows the department-based synchronization scope definition. If omitted during creation, the default value is AllAuthorized. The initial vendor synchronization is determined by syncOnBind. If omitted or set to null during an update, the original value is retained. Updating and saving the scope does not automatically trigger a full synchronization.
   */
  syncScope?: CreateIdentityProviderRequestBodySyncScope;
  static names(): { [key: string]: string } {
    return {
      identityProviderType: 'identityProviderType',
      loginEnabled: 'loginEnabled',
      metadata: 'metadata',
      syncEnabled: 'syncEnabled',
      syncOnBind: 'syncOnBind',
      syncScope: 'syncScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityProviderType: 'string',
      loginEnabled: 'boolean',
      metadata: CreateIdentityProviderRequestBodyMetadata,
      syncEnabled: 'boolean',
      syncOnBind: 'boolean',
      syncScope: CreateIdentityProviderRequestBodySyncScope,
    };
  }

  validate() {
    if(this.metadata && typeof (this.metadata as any).validate === 'function') {
      (this.metadata as any).validate();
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

export class CreateIdentityProviderRequest extends $dara.Model {
  /**
   * @remarks
   * The request body for binding an external identity provider.
   */
  body?: CreateIdentityProviderRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateIdentityProviderRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

