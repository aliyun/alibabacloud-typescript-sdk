// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeSkillShrinkHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  accountContextShrink?: string;
  agentIdentityToken?: string;
  agentProofToken?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      accountContextShrink: 'AccountContext',
      agentIdentityToken: 'Agent-Identity-Token',
      agentProofToken: 'Agent-Proof-Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      accountContextShrink: 'string',
      agentIdentityToken: 'string',
      agentProofToken: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

