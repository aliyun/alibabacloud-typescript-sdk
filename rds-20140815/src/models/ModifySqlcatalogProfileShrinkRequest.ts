// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySQLCatalogProfileShrinkRequest extends $dara.Model {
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
  manualProfileShrink?: string;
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
  tagsShrink?: string;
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
      manualProfileShrink: 'ManualProfile',
      regionId: 'RegionId',
      tagsShrink: 'Tags',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      expectedProfileVersion: 'number',
      manualProfileShrink: 'string',
      regionId: 'string',
      tagsShrink: 'string',
      templateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

