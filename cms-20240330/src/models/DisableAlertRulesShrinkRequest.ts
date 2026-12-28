// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableAlertRulesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule IDs.
   * 
   * This parameter is required.
   */
  alertRuleIdsShrink?: string;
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
      alertRuleIdsShrink: 'alertRuleIds',
      partitionKey: 'partitionKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleIdsShrink: 'string',
      partitionKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

