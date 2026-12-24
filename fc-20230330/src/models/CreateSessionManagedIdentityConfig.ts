// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CreateSessionManagedIdentityOAuthConfig } from "./CreateSessionManagedIdentityOauthConfig";
import { CreateSessionManagedIdentityRoleConfig } from "./CreateSessionManagedIdentityRoleConfig";


export class CreateSessionManagedIdentityConfig extends $dara.Model {
  /**
   * @remarks
   * OAuth resource credential settings for the managed identity, including M2M and user-delegated OAuth options and the user identity used for user-delegated flows.
   * 
   * @example
   * {"m2mOptions":{"example-m2m-provider":{"scopes":["read"],"customParameters":{"audience":"https://api.example.com"}}}}
   */
  oauth?: CreateSessionManagedIdentityOAuthConfig;
  /**
   * @remarks
   * Role settings for temporary credentials. Omitted or null uses the default settings.
   * 
   * @example
   * {"failStrategy":"Block","domains":["*.aliyuncs.com"]}
   */
  role?: CreateSessionManagedIdentityRoleConfig;
  /**
   * @remarks
   * The workload identity name used to obtain temporary credentials.
   * 
   * @example
   * example-workload
   */
  workloadIdentityName?: string;
  static names(): { [key: string]: string } {
    return {
      oauth: 'oauth',
      role: 'role',
      workloadIdentityName: 'workloadIdentityName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      oauth: CreateSessionManagedIdentityOAuthConfig,
      role: CreateSessionManagedIdentityRoleConfig,
      workloadIdentityName: 'string',
    };
  }

  validate() {
    if(this.oauth && typeof (this.oauth as any).validate === 'function') {
      (this.oauth as any).validate();
    }
    if(this.role && typeof (this.role as any).validate === 'function') {
      (this.role as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

