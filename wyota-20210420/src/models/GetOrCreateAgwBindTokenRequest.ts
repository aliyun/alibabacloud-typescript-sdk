// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOrCreateAgwBindTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The main business type.
   * 
   * @example
   * enterprise
   */
  mainBizType?: string;
  /**
   * @remarks
   * The ID of the terminal group.
   * 
   * @example
   * tg-example
   */
  terminalGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      mainBizType: 'MainBizType',
      terminalGroupId: 'TerminalGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mainBizType: 'string',
      terminalGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

