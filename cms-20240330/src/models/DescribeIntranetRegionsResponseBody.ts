// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIntranetRegionsResponseBodyRegions extends $dara.Model {
  /**
   * @remarks
   * The display name of the region, which is the configured Chinese name for the region.
   * 
   * @example
   * 柔佛州
   */
  regionCN?: string;
  /**
   * @remarks
   * The ID of the region that supports internal network probing.
   * 
   * @example
   * ap-southeast-8
   */
  regionEN?: string;
  static names(): { [key: string]: string } {
    return {
      regionCN: 'regionCN',
      regionEN: 'regionEN',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionCN: 'string',
      regionEN: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIntranetRegionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result message of the region query.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The list of regions that support internal network probing.
   */
  regions?: DescribeIntranetRegionsResponseBodyRegions[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12A3B4C5-6789-4D0E-9ABC-12DE3F456A7B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the region query is successful. A value of `true` indicates success, and `false` indicates failure.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      regions: 'regions',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      regions: { 'type': 'array', 'itemType': DescribeIntranetRegionsResponseBodyRegions },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.regions)) {
      $dara.Model.validateArray(this.regions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

