// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDataPermissionGranularityRowsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. A JSON string array. Clears all authorization data for the specified business system user IDs. You must provide at least one of this parameter and Rows.
   * 
   * @example
   * ["emp_001","emp_002"]
   */
  customerUserIdsShrink?: string;
  /**
   * @remarks
   * Required. The ID of the target permission granularity.
   * 
   * This parameter is required.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
  /**
   * @remarks
   * Optional. If provided, the server additionally verifies the ownership relationship between the permission granularity and the permission integration.
   * 
   * @example
   * dpint_01j8example001
   */
  integrationId?: string;
  /**
   * @remarks
   * Optional. A JSON array where each item contains customer_user_id and dimensions. You must provide at least one of this parameter and CustomerUserIds.
   * 
   * @example
   * [{"CustomerUserId":"emp_001","Dimensions":{"region_code":"华东","brand_id":1001}}]
   */
  rowsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      customerUserIdsShrink: 'CustomerUserIds',
      granularityId: 'GranularityId',
      integrationId: 'IntegrationId',
      rowsShrink: 'Rows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserIdsShrink: 'string',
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

