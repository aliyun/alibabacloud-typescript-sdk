// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySQLCatalogProfileRequest extends $dara.Model {
  /**
   * @remarks
   * The RDS instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The profile version that was read, which is used for concurrent update checks.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  expectedProfileVersion?: number;
  /**
   * @remarks
   * The manually confirmed or revised profile fields. Pass an empty object to clear the manual profile.
   * 
   * This parameter is required.
   * 
   * @example
   * {}
   */
  manualProfile?: { [key: string]: any };
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The tags of the template. A maximum of 20 tags are allowed. Pass an empty array to clear the tags.
   * 
   * This parameter is required.
   * 
   * @example
   * ["example"]
   */
  tags?: string[];
  /**
   * @remarks
   * The ID of the SQL template.
   * 
   * This parameter is required.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      expectedProfileVersion: 'ExpectedProfileVersion',
      manualProfile: 'ManualProfile',
      regionId: 'RegionId',
      tags: 'Tags',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      expectedProfileVersion: 'number',
      manualProfile: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      regionId: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
      templateId: 'string',
    };
  }

  validate() {
    if(this.manualProfile) {
      $dara.Model.validateMap(this.manualProfile);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

