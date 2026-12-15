// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableAlertEventIntegrationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the paused integration.
   * 
   * @example
   * 11ebd9ef8b614829bcb492af2c941a3f
   */
  alertEventIntegrationPolicyId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 123-123-234-345-123
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      alertEventIntegrationPolicyId: 'alertEventIntegrationPolicyId',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertEventIntegrationPolicyId: 'string',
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

