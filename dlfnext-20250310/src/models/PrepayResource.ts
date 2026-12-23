// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrepayResource extends $dara.Model {
  /**
   * @remarks
   * The catalog ID.
   */
  catalogId?: string;
  /**
   * @remarks
   * The catalog name.
   */
  catalogName?: string;
  /**
   * @remarks
   * The number of CUs.
   */
  cu?: number;
  /**
   * @remarks
   * The time when the subscription expires.
   */
  expireTime?: number;
  /**
   * @remarks
   * The time when the resources are purchased.
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The instance ID of computing resource.
   */
  instanceId?: string;
  /**
   * @remarks
   * The status of the computing resource.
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

