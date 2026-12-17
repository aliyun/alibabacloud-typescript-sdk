// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerAppsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster. Note: This parameter is required. If it is not provided, the service returns a 400 error.
   * 
   * @example
   * ca0a686115432429ca26cf780f5e9fff5
   */
  clusterId?: string;
  /**
   * @remarks
   * The page number for paging.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The application value to query. Fuzzy matching is supported.
   * 
   * @example
   * cas-adad-qeqwe
   */
  fieldValue?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page during paging. The default value is 20. If this parameter is left empty, 20 entries are returned by default. Specify a value for this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 200
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      currentPage: 'CurrentPage',
      fieldValue: 'FieldValue',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      currentPage: 'number',
      fieldValue: 'string',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

