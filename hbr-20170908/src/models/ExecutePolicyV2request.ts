// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecutePolicyV2Request extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to execute the backup for all data sources associated with the policy. This parameter is valid only when DataSourceId is empty.
   * 
   * @example
   * false
   */
  all?: boolean;
  /**
   * @remarks
   * The data source ID.
   * 
   * @example
   * i-bp1************dtv
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * This parameter is required.
   * 
   * @example
   * po-000************hky
   */
  policyId?: string;
  /**
   * @remarks
   * The rule ID. Only rules with a **RuleType** of **BACKUP** can be executed.
   * 
   * This parameter is required.
   * 
   * @example
   * rule-0002*****ux8
   */
  ruleId?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * 
   * - **UDM_ECS**: ECS full backup.
   * - **CPFS**: CPFS agentless backup.
   * 
   * @example
   * UDM_ECS
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      all: 'All',
      dataSourceId: 'DataSourceId',
      policyId: 'PolicyId',
      ruleId: 'RuleId',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      dataSourceId: 'string',
      policyId: 'string',
      ruleId: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

