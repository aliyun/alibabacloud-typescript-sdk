// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrepayResource extends $dara.Model {
  /**
   * @remarks
   * The ID of the data catalog.
   * 
   * @example
   * clg-xxxx
   */
  catalogId?: string;
  /**
   * @remarks
   * The name of the data catalog.
   * 
   * @example
   * test_catalog
   */
  catalogName?: string;
  /**
   * @remarks
   * The current number of subscription CUs.
   * 
   * @example
   * 10
   */
  cu?: number;
  /**
   * @remarks
   * The expiration time of the subscription.
   * 
   * @example
   * 1769356800000
   */
  expireTime?: number;
  /**
   * @remarks
   * The purchase time of the subscription.
   * 
   * @example
   * 1764070447351
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The instance ID of the subscription compute resource.
   * 
   * @example
   * dlf-cu-quota-xxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The status of the subscription compute resource.
   * 
   * @example
   * RUNNING
   * UPGRADING
   * CEASED
   * RELEASED
   */
  instanceStatus?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      catalogName: 'catalogName',
      cu: 'cu',
      expireTime: 'expireTime',
      gmtCreate: 'gmtCreate',
      instanceId: 'instanceId',
      instanceStatus: 'instanceStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      catalogName: 'string',
      cu: 'number',
      expireTime: 'number',
      gmtCreate: 'number',
      instanceId: 'string',
      instanceStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

