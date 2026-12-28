// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpUpdateTemplateRuleStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the switch update and rule publishing for the model are successful. A value of true indicates success.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

