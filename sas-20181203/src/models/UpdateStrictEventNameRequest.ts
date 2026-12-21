// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateStrictEventNameRequest extends $dara.Model {
  /**
   * @remarks
   * The list of strict mode alerts to be updated. This is a full list. Strict mode alerts not included in this list will be subjected to the opposite operation.
   * > You can call [DescribeStrictEventName](~~DescribeStrictEventName~~) to obtain the list of all strict mode alerts.
   * > -
   */
  eventNameList?: string[];
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies the action to perform on the alerts. Valid values:
   * 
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

