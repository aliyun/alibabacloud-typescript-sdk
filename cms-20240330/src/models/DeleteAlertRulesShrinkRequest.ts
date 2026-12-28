// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAlertRulesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule IDs.
   * 
   * This parameter is required.
   */
  alertRuleIdsShrink?: string;
  /**
   * @remarks
   * The partition key of the alert rules to be deleted. If a partition key is specified, the operation searches for and deletes the rules based on alertRuleIds within the partition. If this parameter is omitted, the operation searches for the rules to be deleted based on alertRuleIds.
   * 
   * @example
   * it-pk-20260115T093000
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

