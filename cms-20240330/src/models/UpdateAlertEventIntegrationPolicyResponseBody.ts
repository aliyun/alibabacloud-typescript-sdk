// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAlertEventIntegrationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the integration.
   * 
   * @example
   * 123123123
   */
  alertEventIntegrationPolicyId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 111111-222-333-1111-33333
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

