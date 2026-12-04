// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to actually activate the service. This is a required JSON Boolean value with no default value. `false` only verifies the interface, authentication, identity, and request parameters, and returns `TEST_OK` upon success without actual activation. `true` initiates service activation; if `OPENING` is returned, it is still being processed. Repeatedly sending `true` is still an activation operation, not a read-only status query. The strings `"true"` and `"false"` are invalid.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  openBenefits?: boolean;
  /**
   * @remarks
   * The tenant name displayed in the management console during the initial self-service activation.
   * 
   * @example
   * Sample Technology
   */
  tenantName?: string;
  static names(): { [key: string]: string } {
    return {
      openBenefits: 'openBenefits',
      tenantName: 'tenantName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      openBenefits: 'boolean',
      tenantName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

