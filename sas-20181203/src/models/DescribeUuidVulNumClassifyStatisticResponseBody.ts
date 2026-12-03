// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataValue } from "./DataValue";


export class DescribeUuidVulNumClassifyStatisticResponseBody extends $dara.Model {
  /**
   * @remarks
   * The vulnerability statistics returned based on the unique identifier of the asset. The key of the map is the server UUID or image ID specified in the request.
   */
  data?: { [key: string]: DataValue };
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * FDF7B8D9-8493-4B90-8D13-E0C1FFCE5F97
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'map', 'keyType': 'string', 'valueType': DataValue },
      requestId: 'string',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

