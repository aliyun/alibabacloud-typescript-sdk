// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchAddRgToSdnRequest extends $dara.Model {
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * cn-hangzhou+dir-363353****
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The region of the workspace.
   * 
   * @example
   * cn-hangzhou
   */
  officeSiteRegion?: string;
  /**
   * @remarks
   * The list of resource group IDs.
   * 
   * @example
   * ["rg-cyo0il2pzge1***"]
   */
  resourceGroupIdJsonList?: string;
  /**
   * @remarks
   * The list of resource group names.
   * 
   * @example
   * ["Test resource group"]
   */
  resourceGroupNameJsonList?: string;
  static names(): { [key: string]: string } {
    return {
      officeSiteId: 'OfficeSiteId',
      officeSiteRegion: 'OfficeSiteRegion',
      resourceGroupIdJsonList: 'ResourceGroupIdJsonList',
      resourceGroupNameJsonList: 'ResourceGroupNameJsonList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      officeSiteId: 'string',
      officeSiteRegion: 'string',
      resourceGroupIdJsonList: 'string',
      resourceGroupNameJsonList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

