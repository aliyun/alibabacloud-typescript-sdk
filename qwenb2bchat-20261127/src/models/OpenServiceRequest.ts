// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The JSON boolean value with no default value. If set to false, the API only validates the interface, authentication, identity, and request parameters, and returns TEST_OK upon success without actual activation. If set to true, the API initiates service activation. If OPENING is returned, the activation is still being processed. Repeatedly sending true still triggers the activation operation and is not a read-only status query. String values such as true or false are invalid.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  openBenefits?: boolean;
  static names(): { [key: string]: string } {
    return {
      openBenefits: 'openBenefits',
    };
  }

  static types(): { [key: string]: any } {
    return {
      openBenefits: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

