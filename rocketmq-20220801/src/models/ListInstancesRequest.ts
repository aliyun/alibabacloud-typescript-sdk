// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The filter condition for the query. If this parameter is not specified, all instances are queried.
   * 
   * @example
   * rmq-cn-7e22ody****
   */
  filter?: string;
  /**
   * @remarks
   * The page number of the returned results.
   * 
   * Valid values: 1 to 100000000.
   * 
   * If the specified value is less than 1, the system defaults to 1. If the specified value is greater than 100000000, the system defaults to 100000000.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * Valid values: 10 to 200.
   * 
   * If the specified value is less than 10, the system defaults to 10. If the specified value is greater than 200, the system defaults to 200.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the resource group to which the instance belongs.
   * 
   * @example
   * rg-acfmx7caj******
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The primary series code of the instance.
   * 
   * Valid values:
   * - standard: Standard Edition.
   * - ultimate: Platinum Edition.
   * - professional: Professional Edition.
   * - dedicated: Exclusive Edition.
   * - shared: Shared Edition.
   */
  seriesCodes?: string[];
  /**
   * @remarks
   * The storage encryption key.
   * 
   * @example
   * key-abcdefgh12345678ijkl
   */
  storageSecretKey?: string;
  /**
   * @remarks
   * The list of resource tags used to filter instances.
   * 
   * @example
   * [{"key": "rmq-test", "value": "test"}]
   */
  tags?: string;
  static names(): { [key: string]: string } {
    return {
      filter: 'filter',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      resourceGroupId: 'resourceGroupId',
      seriesCodes: 'seriesCodes',
      storageSecretKey: 'storageSecretKey',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filter: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceGroupId: 'string',
      seriesCodes: { 'type': 'array', 'itemType': 'string' },
      storageSecretKey: 'string',
      tags: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.seriesCodes)) {
      $dara.Model.validateArray(this.seriesCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

