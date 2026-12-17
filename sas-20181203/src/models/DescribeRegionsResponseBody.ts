// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataEndpointsValue } from "./DataEndpointsValue";


export class DescribeRegionsResponseBodyData extends $dara.Model {
  endpoints?: { [key: string]: DataEndpointsValue };
  /**
   * @example
   * cn-hangzhou-center
   */
  managementCenter?: string;
  /**
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      endpoints: 'Endpoints',
      managementCenter: 'ManagementCenter',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoints: { 'type': 'map', 'keyType': 'string', 'valueType': DataEndpointsValue },
      managementCenter: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(this.endpoints) {
      $dara.Model.validateMap(this.endpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRegionsResponseBody extends $dara.Model {
  data?: DescribeRegionsResponseBodyData[];
  /**
   * @example
   * 2C0699D3-4107-5A46-A4C4-E129A5967788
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
      data: { 'type': 'array', 'itemType': DescribeRegionsResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

