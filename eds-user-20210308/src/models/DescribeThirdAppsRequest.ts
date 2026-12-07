// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeThirdAppsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of identifiers used to filter third-party applications.
   */
  appKeys?: string[];
  /**
   * @remarks
   * The business channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The name used to filter third-party applications.
   * 
   * @example
   * Report Portal
   */
  name?: string;
  /**
   * @remarks
   * The page number to query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records to return on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      appKeys: 'AppKeys',
      businessChannel: 'BusinessChannel',
      name: 'Name',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeys: { 'type': 'array', 'itemType': 'string' },
      businessChannel: 'string',
      name: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.appKeys)) {
      $dara.Model.validateArray(this.appKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

