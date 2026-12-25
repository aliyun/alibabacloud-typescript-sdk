// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLhTaskFlowAndScenarioRequest extends $dara.Model {
  /**
   * @remarks
   * The project workspace ID (Id). You can call [GetLhSpaceByName](https://help.aliyun.com/document_detail/424379.html) to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 24
   */
  spaceId?: number;
  /**
   * @remarks
   * The tenant ID. You can call [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) to obtain this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The user ID. You can call [ListUsers](https://help.aliyun.com/document_detail/141938.html) or [GetUser](https://help.aliyun.com/document_detail/147098.html) to obtain this parameter.
   * 
   * @example
   * 51****
   */
  userId?: number;
  static names(): { [key: string]: string } {
    return {
      spaceId: 'SpaceId',
      tid: 'Tid',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      spaceId: 'number',
      tid: 'number',
      userId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

