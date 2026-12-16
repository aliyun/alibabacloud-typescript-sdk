// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetParameterRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parameter to query. You can obtain the ID from the PagingInfo.Parameters[].Id field in the response of the [ListParameters](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameters) operation.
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

