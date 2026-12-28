// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpsertDataPermissionGranularityRowsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the target permission granularity. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
  /**
   * @remarks
   * The ID of the permission integration. This parameter is optional. If specified, the server additionally verifies the ownership relationship between the permission granularity and the permission integration.
   * 
   * @example
   * dpint_01j8example001
   */
  integrationId?: string;
  /**
   * @remarks
   * The JSON array of authorization data rows to be written. This parameter is required. A single request supports 1 to 1,000 rows. Each item includes the customer user ID, dimensions (the key-value object for permission dimensions), and an optional remark.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"CustomerUserId":"emp_001","Dimensions":{"region_code":"华东","brand_id":1001},"Remark":"华东大区门店授权"}]
   */
  rowsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      granularityId: 'GranularityId',
      integrationId: 'IntegrationId',
      rowsShrink: 'Rows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      granularityId: 'string',
      integrationId: 'string',
      rowsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

