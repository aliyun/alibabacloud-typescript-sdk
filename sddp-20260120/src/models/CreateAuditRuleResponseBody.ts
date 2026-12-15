// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAuditRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the saved sensitive data detection rule.
   * 
   * @example
   * 268
   */
  id?: number;
  /**
   * @remarks
   * The request ID. You can use this ID to locate and troubleshoot request issues.
   * 
   * @example
   * 769FB3C1-F4C9-4******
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

