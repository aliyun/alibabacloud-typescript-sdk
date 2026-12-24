// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListRegionResponseBodyRegionList extends $dara.Model {
  /**
   * @remarks
   * The number of synchronized buckets in the region.
   * 
   * @example
   * 12
   */
  bucketCount?: number;
  /**
   * @remarks
   * The OSS region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The OSS region name.
   * 
   * @example
   * China (Hangzhou)
   */
  regionName?: string;
  static names(): { [key: string]: string } {
    return {
      bucketCount: 'BucketCount',
      regionId: 'RegionId',
      regionName: 'RegionName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketCount: 'number',
      regionId: 'string',
      regionName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListRegionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of regions that contain synchronized OSS buckets.
   */
  regionList?: SddpListRegionResponseBodyRegionList[];
  /**
   * @remarks
   * The unique identifier of the request, which can be used to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      regionList: 'RegionList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionList: { 'type': 'array', 'itemType': SddpListRegionResponseBodyRegionList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.regionList)) {
      $dara.Model.validateArray(this.regionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

