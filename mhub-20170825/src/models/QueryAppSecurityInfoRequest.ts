// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppSecurityInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The AppKey of the specified application, which uniquely identifies the application.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  appKey?: string;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

