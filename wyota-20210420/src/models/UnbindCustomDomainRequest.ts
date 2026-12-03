// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnbindCustomDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The custom domain name to be dissociated.
   * 
   * @example
   * desktop.example.com
   */
  customDomain?: string;
  /**
   * @remarks
   * The business type that corresponds to the custom domain name configuration.
   * 
   * @example
   * enterprise
   */
  mainBizType?: string;
  static names(): { [key: string]: string } {
    return {
      customDomain: 'CustomDomain',
      mainBizType: 'MainBizType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customDomain: 'string',
      mainBizType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

