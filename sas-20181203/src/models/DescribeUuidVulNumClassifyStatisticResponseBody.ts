// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataValue } from "./DataValue";


export class DescribeUuidVulNumClassifyStatisticResponseBody extends $dara.Model {
  /**
   * @remarks
   * The vulnerability statistics returned based on the unique identifiers of assets. The keys of the map are the server UUIDs or image IDs specified in the request.
   * 
   * @example
   * {"1234567890abcdef1234567890abcdef":{"CveNum":1,"EmgNum":0,"SysNum":0,"CmsNum":0,"AppNum":0,"ScaNum":2,"VulAsapSum":1,"VulLaterSum":1,"VulNntfSum":1,"SysAsapNum":1}}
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

