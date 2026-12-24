// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionManagedIdentityRoleConfig extends $dara.Model {
  /**
   * @remarks
   * The domains eligible for request signing. If omitted or set to null, the platform defaults are used. An empty array disables managed identity signing. Exact domains and wildcard suffixes such as *.aliyuncs.com are supported.
   * 
   * @example
   * ["*.aliyuncs.com"]
   */
  domains?: string[];
  /**
   * @remarks
   * The behavior when managed identity credentials cannot be obtained. Valid values: Block and Allow.
   * 
   * @example
   * Block
   */
  failStrategy?: string;
  /**
   * @remarks
   * A JSON object string that further restricts the temporary credentials.
   * 
   * @example
   * {"Version":"1","Statement":[{"Effect":"Allow","Action":["oss:GetObject"],"Resource":["acs:oss:*:*:example-bucket/*"]}]}
   */
  sessionPolicy?: string;
  static names(): { [key: string]: string } {
    return {
      domains: 'domains',
      failStrategy: 'failStrategy',
      sessionPolicy: 'sessionPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domains: { 'type': 'array', 'itemType': 'string' },
      failStrategy: 'string',
      sessionPolicy: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domains)) {
      $dara.Model.validateArray(this.domains);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

