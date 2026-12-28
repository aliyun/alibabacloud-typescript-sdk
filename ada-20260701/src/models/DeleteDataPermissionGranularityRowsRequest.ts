// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDataPermissionGranularityRowsRequestRows extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the business system user to whom the authorization record to be deleted belongs. The length is 1 to 256 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * Required. The complete permission dimension key-value pairs corresponding to the authorization record to be deleted.
   * 
   * This parameter is required.
   * 
   * @example
   * {"region_code":"华东","brand_id":1001}
   */
  dimensions?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      dimensions: 'Dimensions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      dimensions: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.dimensions) {
      $dara.Model.validateMap(this.dimensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteDataPermissionGranularityRowsRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. A JSON string array. Clears all authorization data for the specified business system user IDs. You must provide at least one of this parameter and Rows.
   * 
   * @example
   * ["emp_001","emp_002"]
   */
  customerUserIds?: string[];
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
  rows?: DeleteDataPermissionGranularityRowsRequestRows[];
  static names(): { [key: string]: string } {
    return {
      customerUserIds: 'CustomerUserIds',
      granularityId: 'GranularityId',
      integrationId: 'IntegrationId',
      rows: 'Rows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserIds: { 'type': 'array', 'itemType': 'string' },
      granularityId: 'string',
      integrationId: 'string',
      rows: { 'type': 'array', 'itemType': DeleteDataPermissionGranularityRowsRequestRows },
    };
  }

  validate() {
    if(Array.isArray(this.customerUserIds)) {
      $dara.Model.validateArray(this.customerUserIds);
    }
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

