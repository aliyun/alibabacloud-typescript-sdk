// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpsertDataPermissionGranularityRowsRequestRows extends $dara.Model {
  /**
   * @remarks
   * The user identifier in the business system. This parameter is required. The value must be 1 to 256 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * The key-value object for permission dimensions. This parameter is required. It contains all permission dimension codes for the permission granularity and the corresponding authorization values. Text and 64-bit integers are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * {"region_code":"华东","brand_id":1001}
   */
  dimensions?: { [key: string]: any };
  /**
   * @remarks
   * The remark. This parameter is optional. It is used for list display and search positioning, and does not participate in permission filtering. The value can be up to 256 characters in length.
   * 
   * @example
   * Store authorization for the East China region
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      dimensions: 'Dimensions',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      dimensions: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      remark: 'string',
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

export class UpsertDataPermissionGranularityRowsRequest extends $dara.Model {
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
  rows?: UpsertDataPermissionGranularityRowsRequestRows[];
  static names(): { [key: string]: string } {
    return {
      granularityId: 'GranularityId',
      integrationId: 'IntegrationId',
      rows: 'Rows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      granularityId: 'string',
      integrationId: 'string',
      rows: { 'type': 'array', 'itemType': UpsertDataPermissionGranularityRowsRequestRows },
    };
  }

  validate() {
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

