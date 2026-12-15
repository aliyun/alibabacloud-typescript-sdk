// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteTlsInspectRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the TLS inspection policy.
   * 
   * This parameter is required.
   * 
   * @example
   * tir-ed0db721f*****ab262
   */
  tlsInspectRuleId?: string;
  static names(): { [key: string]: string } {
    return {
      tlsInspectRuleId: 'TlsInspectRuleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tlsInspectRuleId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

