// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyOfficeSiteSecurityProtectionRequest extends $dara.Model {
  /**
   * @remarks
   * The list of office network IDs.
   * 
   * This parameter is required.
   */
  officeSiteIds?: string[];
  /**
   * @remarks
   * The Network Security Protection Settings for the office network.
   * 
   * This parameter is required.
   * 
   * @example
   * SASE
   */
  securityProtection?: string;
  static names(): { [key: string]: string } {
    return {
      officeSiteIds: 'OfficeSiteIds',
      securityProtection: 'SecurityProtection',
    };
  }

  static types(): { [key: string]: any } {
    return {
      officeSiteIds: { 'type': 'array', 'itemType': 'string' },
      securityProtection: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.officeSiteIds)) {
      $dara.Model.validateArray(this.officeSiteIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

