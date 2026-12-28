// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReplaceDataPermissionUserGranularityRowsRequestRows extends $dara.Model {
  /**
   * @remarks
   * Required. Contains all permission dimension codes for the permission granularity and the corresponding authorization values. Text and 64-bit integers are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * {"region_code":"华东","brand_id":1001}
   */
  dimensions?: { [key: string]: any };
  /**
   * @remarks
   * Optional. Used for list display and search. It is not used for permission filtering. Maximum length: 256 characters.
   * 
   * @example
   * All brands in East China region
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      dimensions: 'Dimensions',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class ReplaceDataPermissionUserGranularityRowsRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the business system user whose authorization data is to be overwritten.
   * 
   * This parameter is required.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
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
   * Optional. If specified, additionally verifies the ownership relationship between the permission granularity and the permission integration.
   * 
   * @example
   * dpint_01j8example001
   */
  integrationId?: string;
  /**
   * @remarks
   * Required. A JSON array that supports 0 to 2,000 rows per request. Each item contains dimensions (a key-value object for each permission dimension) and an optional remark. Passing an empty array clears all authorizations for the user at this granularity.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"Dimensions":{"region_code":"华东","brand_id":1001},"Remark":"华东大区全品牌"}]
   */
  rows?: ReplaceDataPermissionUserGranularityRowsRequestRows[];
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      granularityId: 'GranularityId',
      integrationId: 'IntegrationId',
      rows: 'Rows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      granularityId: 'string',
      integrationId: 'string',
      rows: { 'type': 'array', 'itemType': ReplaceDataPermissionUserGranularityRowsRequestRows },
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

