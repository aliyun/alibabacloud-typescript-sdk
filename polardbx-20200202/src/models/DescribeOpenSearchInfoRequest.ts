// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOpenSearchInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Search instance.
   * 
   * This parameter is required.
   * 
   * @example
   * pxs-bjr1a2b3c4d5e6
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * The region ID of the Search instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceName: 'DBInstanceName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

