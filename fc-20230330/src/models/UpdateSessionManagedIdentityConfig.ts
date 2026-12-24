// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { UpdateSessionManagedIdentityOAuthConfig } from "./UpdateSessionManagedIdentityOauthConfig";


export class UpdateSessionManagedIdentityConfig extends $dara.Model {
  /**
   * @remarks
   * The OAuth provider option tables and user identity to update. Omitted tables retain their current values. Empty objects clear them. Non-empty objects replace the corresponding table.
   * 
   * @example
   * {"m2mOptions":{},"userId":"user-12345"}
   */
  oauth?: UpdateSessionManagedIdentityOAuthConfig;
  static names(): { [key: string]: string } {
    return {
      oauth: 'oauth',
    };
  }

  static types(): { [key: string]: any } {
    return {
      oauth: UpdateSessionManagedIdentityOAuthConfig,
    };
  }

  validate() {
    if(this.oauth && typeof (this.oauth as any).validate === 'function') {
      (this.oauth as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

