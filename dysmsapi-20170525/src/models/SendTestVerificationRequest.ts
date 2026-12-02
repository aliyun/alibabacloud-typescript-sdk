// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendTestVerificationRequest extends $dara.Model {
  /**
   * @remarks
   * The phone number to receive the SMS message.
   * 
   * @example
   * 1390000****
   */
  phone?: string;
  static names(): { [key: string]: string } {
    return {
      phone: 'Phone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

