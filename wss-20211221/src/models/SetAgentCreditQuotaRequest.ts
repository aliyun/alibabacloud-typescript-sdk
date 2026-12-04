// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetAgentCreditQuotaRequest extends $dara.Model {
  /**
   * @remarks
   * The list of agent IDs.
   */
  agentIds?: string[];
  /**
   * @remarks
   * The agent type.
   * 
   * @example
   * JVSClaw
   */
  agentType?: string;
  /**
   * @remarks
   * The business type.
   * 
   * @example
   * BUSINESS
   */
  bizType?: string;
  /**
   * @remarks
   * The credit quota.
   * 
   * @example
   * 200
   */
  creditQuota?: number;
  /**
   * @remarks
   * The type of operator scenarios. Valid values:
   * - NaturalMonthlyOwn or not specified: natural monthly exclusive
   * - JzYearlyShare: Jz yearly shared
   * - JzYearlyOwn: Jz yearly exclusive
   * 
   * @example
   * NaturalMonthlyOwn
   */
  sceneType?: string;
  static names(): { [key: string]: string } {
    return {
      agentIds: 'AgentIds',
      agentType: 'AgentType',
      bizType: 'BizType',
      creditQuota: 'CreditQuota',
      sceneType: 'SceneType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentIds: { 'type': 'array', 'itemType': 'string' },
      agentType: 'string',
      bizType: 'string',
      creditQuota: 'number',
      sceneType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.agentIds)) {
      $dara.Model.validateArray(this.agentIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

