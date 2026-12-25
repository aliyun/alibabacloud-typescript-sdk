// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableAlertRulesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of unique IDs of the alert rules.
   * 
   * This parameter is required.
   */
  alertRuleIdsShrink?: string;
  /**
   * @remarks
   * The partition key to which the alert rules belong. If you specify a non-blank value, the system searches for each rule ID in alertRuleIds and matches the partition key in the rule record. If you omit this parameter or specify a blank value, the system searches only by rule ID.
   * 
   * @example
   * 1234567890123456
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

