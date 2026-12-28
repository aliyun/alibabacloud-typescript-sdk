// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableAlertRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule IDs.
   * 
   * This parameter is required.
   */
  alertRuleIds?: string[];
  /**
   * @remarks
   * The partition key of the target alert rules. If you specify a partition key, the operation searches for the rules to disable by alert rule ID and partition key. If you omit or leave this parameter empty, the operation searches for the rules by alert rule ID.
   * 
   * @example
   * it-pk-20261201T093000
   */
  partitionKey?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleIds: 'alertRuleIds',
      partitionKey: 'partitionKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleIds: { 'type': 'array', 'itemType': 'string' },
      partitionKey: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alertRuleIds)) {
      $dara.Model.validateArray(this.alertRuleIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

