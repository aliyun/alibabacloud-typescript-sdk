// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateSQLCatalogProfilesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the ApsaraDB RDS instance.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to forcibly regenerate existing profiles. Default value: false.
   * 
   * @example
   * false
   */
  force?: boolean;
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
   * The IDs of the templates for which you want to generate profiles. You can specify 1 to 100 template IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * ["t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"]
   */
  templateIds?: string[];
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      force: 'Force',
      regionId: 'RegionId',
      templateIds: 'TemplateIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      force: 'boolean',
      regionId: 'string',
      templateIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.templateIds)) {
      $dara.Model.validateArray(this.templateIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

