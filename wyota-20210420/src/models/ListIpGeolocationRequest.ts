// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIpGeolocationRequest extends $dara.Model {
  /**
   * @remarks
   * The device type. Valid values: 0: Hardware terminal. 1: Software terminal.
   * 
   * @example
   * 0
   */
  clientType?: number;
  /**
   * @remarks
   * The main business type.
   * 
   * @example
   * enterprise
   */
  mainBizType?: string;
  static names(): { [key: string]: string } {
    return {
      clientType: 'ClientType',
      mainBizType: 'MainBizType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientType: 'number',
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

