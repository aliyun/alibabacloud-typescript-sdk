// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAlertRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule IDs.
   * 
   * This parameter is required.
   */
  alertRuleIds?: string[];
  /**
   * @remarks
   * The partition key of the alert rules to delete. If you specify a partition key, the operation searches for and deletes the rules within the partition based on the alertRuleIds parameter. If you omit this parameter, the operation searches for the rules to delete based on the alertRuleIds parameter.
   * 
   * @example
   * it-pk-20260115T093000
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

