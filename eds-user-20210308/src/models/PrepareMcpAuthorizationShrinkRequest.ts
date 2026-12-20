// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrepareMcpAuthorizationShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel. Valid values: ENTERPRISE and BUSINESS. Default value: ENTERPRISE.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the end user. If the user does not exist, automatic creation of a convenience account is performed.
   * 
   * This parameter is required.
   * 
   * @example
   * user01
   */
  endUserId?: string;
  /**
   * @remarks
   * The validity period of the token, in seconds. Default value: 15552000 (180 days). Valid values: 1 to 15552000.
   * 
   * @example
   * 15552000
   */
  expiration?: number;
  /**
   * @remarks
   * The authorized resource. Currently, only a single cloud desktop pool (DESKTOP_GROUP) is supported.
   * 
   * This parameter is required.
   */
  resourceShrink?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      endUserId: 'EndUserId',
      expiration: 'Expiration',
      resourceShrink: 'Resource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      endUserId: 'string',
      expiration: 'number',
      resourceShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

