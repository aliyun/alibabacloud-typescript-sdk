// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TriggerStackResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 5FE84246-BB17-54BF-9F7A-F496270AC6DA
   */
  requestId?: string;
  /**
   * @remarks
   * The trigger ID of the operation. Save this ID to query the execution result or confirm the corresponding plan.
   * 
   * @example
   * event-as151av2iadc5f6c2k0****
   */
  triggerId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      triggerId: 'triggerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      triggerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

