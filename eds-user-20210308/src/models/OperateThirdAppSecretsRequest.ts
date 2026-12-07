// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateThirdAppSecretsRequest extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The type of operation to perform on the third-party application key.
   * 
   * @example
   * GENERATE
   */
  operateType?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      operateType: 'OperateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      operateType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

