// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTenantObjectBindingsByAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The query dimension. A value of project indicates that resources bound to a specified project are queried. A value of tenant indicates that projects bound to a specified resource are queried.
   * 
   * This parameter is required.
   * 
   * @example
   * tenant
   */
  key?: string;
  /**
   * @remarks
   * The pagination cursor. This parameter can be omitted for the first query. To query the next page, pass the marker returned from the previous page.
   * 
   * @example
   * next-page-token
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of records to query per page. Default value: 10. If a value greater than 10 is specified, it is processed as 10.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The name of the bound object. If key is project, specify the project name. If key is tenant, specify the tenant resource name.
   * 
   * This parameter is required.
   * 
   * @example
   * example_quota
   */
  name?: string;
  /**
   * @remarks
   * The MaxCompute region ID where the resource resides. If omitted, the region in the call context is used.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant in the call context is used.
   * 
   * @example
   * 123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The type of the resource to attach. Common valid values include QUOTA (quota), NETWORKLINK (network connectivity), SERVER (external data source), and IMAGE (image).
   * 
   * This parameter is required.
   * 
   * @example
   * QUOTA
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      marker: 'marker',
      maxItem: 'maxItem',
      name: 'name',
      regionId: 'regionId',
      tenantId: 'tenantId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      marker: 'string',
      maxItem: 'number',
      name: 'string',
      regionId: 'string',
      tenantId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

