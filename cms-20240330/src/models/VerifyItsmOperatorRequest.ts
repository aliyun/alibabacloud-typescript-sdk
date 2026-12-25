// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyItsmOperatorRequest extends $dara.Model {
  /**
   * @example
   * 11111111-2222-4333-8444-555555555555
   */
  contactId?: string;
  /**
   * @example
   * 138****0000
   */
  phone?: string;
  /**
   * @example
   * 86
   */
  phoneCode?: string;
  /**
   * @example
   * [REDACTED JWT]
   */
  session?: string;
  /**
   * @example
   * default-cms-1234567890123456-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      contactId: 'contactId',
      phone: 'phone',
      phoneCode: 'phoneCode',
      session: 'session',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactId: 'string',
      phone: 'string',
      phoneCode: 'string',
      session: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

