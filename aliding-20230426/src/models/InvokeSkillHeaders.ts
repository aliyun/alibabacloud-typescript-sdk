// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeSkillHeadersAccountContext extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 012345
   */
  accountId?: string;
  alidingSsoTicket?: string;
  ssoTicket?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      alidingSsoTicket: 'alidingSsoTicket',
      ssoTicket: 'ssoTicket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      alidingSsoTicket: 'string',
      ssoTicket: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InvokeSkillHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  accountContext?: InvokeSkillHeadersAccountContext;
  agentIdentityToken?: string;
  agentProofToken?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      accountContext: 'AccountContext',
      agentIdentityToken: 'Agent-Identity-Token',
      agentProofToken: 'Agent-Proof-Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      accountContext: InvokeSkillHeadersAccountContext,
      agentIdentityToken: 'string',
      agentProofToken: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    if(this.accountContext && typeof (this.accountContext as any).validate === 'function') {
      (this.accountContext as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

