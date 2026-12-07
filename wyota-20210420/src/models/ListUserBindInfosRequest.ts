// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserBindInfosRequest extends $dara.Model {
  /**
   * @remarks
   * The Active Directory (AD) domain.
   * 
   * @example
   * ad.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The client type. Valid values:
   * - 1: Zero client.
   * - 2: Software client.
   * 
   * @example
   * 1
   */
  clientType?: number;
  /**
   * @remarks
   * directoryId
   * 
   * @example
   * d-83k2example
   */
  directoryId?: string;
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
  /**
   * @remarks
   * The user type. Valid values: SIMPLE and AD.
   * 
   * @example
   * SIMPLE
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      clientType: 'ClientType',
      directoryId: 'DirectoryId',
      endUserIds: 'EndUserIds',
      mainBizType: 'MainBizType',
      userType: 'UserType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      clientType: 'number',
      directoryId: 'string',
      endUserIds: { 'type': 'array', 'itemType': 'string' },
      mainBizType: 'string',
      userType: 'string',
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

