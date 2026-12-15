// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDataConnectorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the collector to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * dc-07423146****
   */
  dataConnectorId?: string;
  /**
   * @remarks
   * The display language of the returned content. zh indicates Chinese, and en indicates English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The user ID from the member perspective.
   * 
   * @example
   * 173326****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataConnectorId: 'DataConnectorId',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataConnectorId: 'string',
      lang: 'string',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

