// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLCatalogTemplateRequest extends $dara.Model {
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
   * Specifies whether to return anomaly evidence. Default value: false.
   * 
   * @example
   * false
   */
  includeAnomalyEvidence?: boolean;
  /**
   * @remarks
   * Specifies whether to return the template body. Default value: false. Enable this parameter only when necessary.
   * 
   * @example
   * false
   */
  includeSQL?: boolean;
  /**
   * @remarks
   * The ID of the region where the instance resides. The request uses the ApsaraDB RDS endpoint of this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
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
      includeAnomalyEvidence: 'IncludeAnomalyEvidence',
      includeSQL: 'IncludeSQL',
      regionId: 'RegionId',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      includeAnomalyEvidence: 'boolean',
      includeSQL: 'boolean',
      regionId: 'string',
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

