// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEndpointByRegionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the MaxCompute region to query. If omitted, the region in the request context is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      region: 'region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

