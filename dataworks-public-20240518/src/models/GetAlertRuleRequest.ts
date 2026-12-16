// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAlertRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert rule to query, specified as a string. You can obtain the ID from the PagingInfo.AlertRules[].Id parameter in the response of the [ListAlertRules](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListAlertRules) operation.
   * 
   * @example
   * 28547072
   */
  id?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

