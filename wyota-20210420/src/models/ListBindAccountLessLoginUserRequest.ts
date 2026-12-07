// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListBindAccountLessLoginUserRequest extends $dara.Model {
  /**
   * @remarks
   * The terminal type. Valid values: 1: Zero client. 2: Soft client.
   * 
   * @example
   * 1
   */
  clientType?: number;
  /**
   * @remarks
   * The list of user logon identifiers.
   */
  endUserIds?: string[];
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
      endUserIds: 'EndUserIds',
      mainBizType: 'MainBizType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientType: 'number',
      endUserIds: { 'type': 'array', 'itemType': 'string' },
      mainBizType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endUserIds)) {
      $dara.Model.validateArray(this.endUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

