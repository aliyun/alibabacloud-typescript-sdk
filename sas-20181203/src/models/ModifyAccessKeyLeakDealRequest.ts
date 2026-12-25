// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAccessKeyLeakDealRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the AccessKey leak record.
   * >You can call the [DescribeAccesskeyLeakList](~~DescribeAccesskeyLeakList~~) operation to obtain this parameter. This parameter and the **IdList** parameter cannot both be empty.
   * 
   * @example
   * 123
   */
  id?: number;
  /**
   * @remarks
   * The IDs of the AccessKey leak records.
   */
  idList?: number[];
  /**
   * @remarks
   * The remarks for handling the AccessKey leak record.
   * 
   * @example
   * disabled.
   */
  remark?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The method used to process AccessKey leak information. Valid values:
   * - **manual**: Manual processing.
   * - **disable**: Disable.
   * - **add-whitelist**: Add to the whitelist.
   * 
   * This parameter is required.
   * 
   * @example
   * disable
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      idList: 'IdList',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      idList: { 'type': 'array', 'itemType': 'number' },
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.idList)) {
      $dara.Model.validateArray(this.idList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

