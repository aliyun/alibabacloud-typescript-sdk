// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLicenseKeyRequest extends $dara.Model {
  /**
   * @remarks
   * The purpose description of the collection credential. The description can be up to 256 characters in length. The server removes leading and trailing whitespace. A blank description is treated as not provided.
   * 
   * @example
   * Application collection credential
   */
  description?: string;
  /**
   * @remarks
   * The name of the collection credential. The name is case-sensitive and must be 1 to 32 characters in length. It can contain only letters, digits, underscores (_), and hyphens (-). Only system_initial indicates the initial system credential. initial and default can be used as regular names.
   * 
   * This parameter is required.
   * 
   * @example
   * prod01
   */
  keyName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      keyName: 'keyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      keyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

