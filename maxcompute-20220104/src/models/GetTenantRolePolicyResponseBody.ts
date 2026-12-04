// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTenantRolePolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The JSON string of the policy.
   * 
   * @example
   * {"Statement":[],"Version":"1"}
   */
  data?: string;
  /**
   * @remarks
   * The unique identifier of the API request. Provide this identifier when troubleshooting API call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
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

