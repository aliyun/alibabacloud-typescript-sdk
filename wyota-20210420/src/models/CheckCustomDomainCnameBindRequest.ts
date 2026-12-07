// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckCustomDomainCnameBindRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name whose binding status is to be checked.
   * 
   * @example
   * desktop.example.com
   */
  customDomain?: string;
  /**
   * @remarks
   * The primary business type.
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

