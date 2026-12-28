// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNotificationStrategyListRequest extends $dara.Model {
  /**
   * @remarks
   * The Policy Name of the notification policy to query.
   * 
   * @example
   * Production environment alert notification
   */
  name?: string;
  /**
   * @remarks
   * The page number to query.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The maximum number of notification policies to return per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  regionId?: string;
  /**
   * @remarks
   * The UUID of the notification policy to query.
   * 
   * @example
   * b1234c567d8941e2845f6a789bcdefab
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      page: 'Page',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      page: 'number',
      pageSize: 'number',
      regionId: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

