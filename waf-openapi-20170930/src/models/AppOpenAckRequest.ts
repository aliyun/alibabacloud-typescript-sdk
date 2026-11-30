// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AppOpenAckRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  ack?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  appName?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  asyncMethod?: string;
  region?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  serviceId?: string;
  static names(): { [key: string]: string } {
    return {
      ack: 'Ack',
      appName: 'AppName',
      asyncMethod: 'AsyncMethod',
      region: 'Region',
      resourceOwnerId: 'ResourceOwnerId',
      serviceId: 'ServiceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ack: 'string',
      appName: 'string',
      asyncMethod: 'string',
      region: 'string',
      resourceOwnerId: 'number',
      serviceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

