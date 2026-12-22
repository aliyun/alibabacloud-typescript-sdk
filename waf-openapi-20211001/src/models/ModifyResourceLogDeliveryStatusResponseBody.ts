// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyResourceLogDeliveryStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the external log delivery configuration.
   * 
   * @example
   * test1
   */
  deliveryName?: string;
  /**
   * @remarks
   * The external log delivery type for the protected object. Valid values:
   * 
   * - **syslog**: delivers logs to a syslog service.
   * 
   * - **kafka**: delivers logs to a Kafka service.
   * 
   * @example
   * sls
   */
  deliveryType?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19******
   */
  requestId?: string;
  /**
   * @remarks
   * The external log delivery status of the protected object. Valid values:
   * 
   * - **true**: enabled
   * 
   * - **false**: shutdown
   * 
   * @example
   * true
   */
  status?: boolean;
  static names(): { [key: string]: string } {
    return {
      deliveryName: 'DeliveryName',
      deliveryType: 'DeliveryType',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deliveryName: 'string',
      deliveryType: 'string',
      requestId: 'string',
      status: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

