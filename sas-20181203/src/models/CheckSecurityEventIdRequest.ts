// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckSecurityEventIdRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the alert events to be verified. You can specify up to 100 alert event IDs. If this parameter is left empty, the verification result **Data** defaults to **false**, indicating that the events do not belong to the specified server.
   * > Call the [DescribeSuspEvents](~~DescribeSuspEvents~~) operation to retrieve this parameter.
   * 
   * @example
   * ["1234567","98765432"]
   */
  securityEventIds?: string[];
  /**
   * @remarks
   * The UUID of the server to be verified.
   * > Call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to retrieve this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 96ad2473-bc60-45ba-ad1c-932e2866****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      securityEventIds: 'SecurityEventIds',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityEventIds: { 'type': 'array', 'itemType': 'string' },
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.securityEventIds)) {
      $dara.Model.validateArray(this.securityEventIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

