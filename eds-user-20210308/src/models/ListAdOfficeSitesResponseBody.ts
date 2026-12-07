// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAdOfficeSitesResponseBodyAdOfficeSites extends $dara.Model {
  /**
   * @remarks
   * The enterprise AD domain name associated with the workspace.
   * 
   * @example
   * ad.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The name of the AD workspace.
   * 
   * @example
   * R&D department workspace
   */
  adName?: string;
  /**
   * @remarks
   * The region ID of the AD workspace.
   * 
   * @example
   * cn-hangzhou
   */
  adRegionId?: string;
  /**
   * @remarks
   * Indicates whether the AD workspace supports advanced features.
   */
  isSupportAdvancedFeatures?: boolean;
  /**
   * @remarks
   * The ID of the AD workspace.
   * 
   * @example
   * cn-hangzhou+dir-363353****
   */
  workspaceName?: string;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      adName: 'AdName',
      adRegionId: 'AdRegionId',
      isSupportAdvancedFeatures: 'IsSupportAdvancedFeatures',
      workspaceName: 'WorkspaceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      adName: 'string',
      adRegionId: 'string',
      isSupportAdvancedFeatures: 'boolean',
      workspaceName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAdOfficeSitesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of AD workspaces for the tenant.
   */
  adOfficeSites?: ListAdOfficeSitesResponseBodyAdOfficeSites[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      adOfficeSites: 'AdOfficeSites',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adOfficeSites: { 'type': 'array', 'itemType': ListAdOfficeSitesResponseBodyAdOfficeSites },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.adOfficeSites)) {
      $dara.Model.validateArray(this.adOfficeSites);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

