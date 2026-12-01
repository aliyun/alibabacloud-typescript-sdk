// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to activate the service. This is a required JSON boolean value with no default value. Set to `false` to validate the API, authentication, identity, and request parameters only. A successful validation returns `TEST_OK` without actual activation. Set to `true` to initiate service activation. If `OPENING` is returned, the activation is still in progress. Repeatedly sending `true` still triggers an activation operation and is not a read-only status query. String values such as `true` or `false` are invalid.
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

