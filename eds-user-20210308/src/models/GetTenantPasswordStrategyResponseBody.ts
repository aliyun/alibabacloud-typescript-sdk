// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTenantPasswordStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of alternative characters in the password policy.
   */
  alternativeChars?: string[];
  /**
   * @remarks
   * The password length required by the password policy.
   * 
   * @example
   * 10
   */
  passwordLength?: string;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      alternativeChars: 'AlternativeChars',
      passwordLength: 'PasswordLength',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alternativeChars: { 'type': 'array', 'itemType': 'string' },
      passwordLength: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alternativeChars)) {
      $dara.Model.validateArray(this.alternativeChars);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

