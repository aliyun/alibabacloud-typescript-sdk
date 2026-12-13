// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestoreDBInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The version number of the serverless configuration. The version number increments after the configuration is changed.
   * 
   * @example
   * 1
   */
  configVersion?: number;
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * pxc-*********
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 12345
   */
  orderId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9B2F3840-XXXX-XXXX-XXXX-2D5C3A31797C
   */
  requestId?: string;
  /**
   * @remarks
   * The current status of the serverless operation or configuration.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      configVersion: 'ConfigVersion',
      DBInstanceName: 'DBInstanceName',
      orderId: 'OrderId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configVersion: 'number',
      DBInstanceName: 'string',
      orderId: 'string',
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

