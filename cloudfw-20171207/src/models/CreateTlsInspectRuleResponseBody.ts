// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTlsInspectRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0DC783F1-B3A7-578D-8A63-*****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the TLS inspection policy.
   * 
   * @example
   * tir-ed0db721f9*****ab262
   */
  tlsInspectRuleId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      tlsInspectRuleId: 'TlsInspectRuleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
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

