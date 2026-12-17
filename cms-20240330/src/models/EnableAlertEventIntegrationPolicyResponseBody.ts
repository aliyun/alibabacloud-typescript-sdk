// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableAlertEventIntegrationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned integration ID.
   * 
   * @example
   * 11ebd9ef8b614829bcb492af2c941a3f
   */
  alertEventIntegrationPolicyId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 123-0F43-23423-AC43-34234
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

