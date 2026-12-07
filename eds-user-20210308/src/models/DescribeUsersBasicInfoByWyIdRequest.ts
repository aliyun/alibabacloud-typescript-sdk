// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUsersBasicInfoByWyIdRequest extends $dara.Model {
  /**
   * @remarks
   * The Wuying business channel used for the request.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The list of Wuying account IDs to query.
   */
  wyIds?: string[];
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      wyIds: 'WyIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      wyIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.wyIds)) {
      $dara.Model.validateArray(this.wyIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

