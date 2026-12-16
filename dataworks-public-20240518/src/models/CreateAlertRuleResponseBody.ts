// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAlertRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the created alert rule. You can pass this ID to [GetAlertRule](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetAlertRule) to query the rule details.
   * 
   * @example
   * 123123
   */
  id?: number;
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * A6C6B486-E3A2-5D52-9E76-D9380485D946
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

