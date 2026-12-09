// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKeystoresRequest extends $dara.Model {
  /**
   * @remarks
   * Removes the keystore configuration.
   */
  remove?: string[];
  /**
   * @remarks
   * Adds or updates the keystore.
   * 
   * @example
   * {"xpack.security.authc.realms.ldap.ldap2.secure_bind_password":"ab3!51****!23D5ab"}
   */
  update?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether to force the update. Valid values:
   * - true: Forced.
   * - false: Not forced.
   * 
   * @example
   * false
   */
  force?: string;
  static names(): { [key: string]: string } {
    return {
      remove: 'remove',
      update: 'update',
      force: 'force',
    };
  }

  static types(): { [key: string]: any } {
    return {
      remove: { 'type': 'array', 'itemType': 'string' },
      update: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      force: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.remove)) {
      $dara.Model.validateArray(this.remove);
    }
    if(this.update) {
      $dara.Model.validateMap(this.update);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

