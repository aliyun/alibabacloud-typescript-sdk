// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAppsRequest extends $dara.Model {
  /**
   * @remarks
   * The application type. Valid values:
   *     
   *     1: iOS.
   *     2: Android.
   *     8: Mobi web.
   *     9: Mobi mobile.
   * 
   * @example
   * 1
   */
  osType?: number;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  page?: string;
  /**
   * @remarks
   * - The number of applications per page. Default value: 20.
   * - Valid values: 1 to 100.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  productId?: string;
  static names(): { [key: string]: string } {
    return {
      osType: 'OsType',
      page: 'Page',
      pageSize: 'PageSize',
      productId: 'ProductId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      osType: 'number',
      page: 'string',
      pageSize: 'string',
      productId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

