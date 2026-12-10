// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProjectDrProgressRequest extends $dara.Model {
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries to return per page. Default value: 10. The value must be greater than 0. If the value exceeds 50, the system uses 50.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Filters projects by name using fuzzy match. For example, if you specify sales, the system matches demo_sales_prod. If you omit this parameter, the system queries eligible projects in the current tenant and region.
   * 
   * @example
   * sales
   */
  projectName?: string;
  /**
   * @remarks
   * The region of the projects to query. The server obtains the region from the request context. You can omit this parameter.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      projectName: 'projectName',
      region: 'region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      projectName: 'string',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

