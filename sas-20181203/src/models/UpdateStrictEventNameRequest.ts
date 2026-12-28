// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateStrictEventNameRequest extends $dara.Model {
  /**
   * @remarks
   * The list of strict mode alerts to be modified. This is a full list. Strict mode alerts not included in the list will be subjected to the opposite operation.
   * > You can call the [DescribeStrictEventName](~~DescribeStrictEventName~~) operation to obtain the list of all strict mode alerts.
   * > -
   */
  eventNameList?: string[];
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The action operator for the rule. Valid values:
   * - *on*: enables alerts.
   * - *off*: disables alerts.
   * 
   * This parameter is required.
   * 
   * @example
   * on
   */
  operator?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      eventNameList: 'EventNameList',
      lang: 'Lang',
      operator: 'Operator',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventNameList: { 'type': 'array', 'itemType': 'string' },
      lang: 'string',
      operator: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.eventNameList)) {
      $dara.Model.validateArray(this.eventNameList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

