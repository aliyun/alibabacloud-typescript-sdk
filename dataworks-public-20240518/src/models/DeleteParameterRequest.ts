// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteParameterRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parameter to delete. You can obtain the ID from the `PagingInfo.Parameters[].Id` field returned by the [ListParameters](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameters) operation. Before deletion, you must remove task references to this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

