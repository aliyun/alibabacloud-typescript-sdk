// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionsRequest extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account UID, which is typically injected by the gateway based on the caller identity.
   * 
   * @example
   * 127608589417****
   */
  aliUid?: number;
  /**
   * @remarks
   * The business type, which is used to determine whether a special region uses a special management center. This takes effect when the supported business types configured for the special region include this value or **default**. If you do not specify this parameter, the default value is **default**. The valid values are driven by server-side configurations.
   * 
   * @example
   * default
   */
  bizType?: string;
  /**
   * @remarks
   * Specifies the ID of the region to query. If you specify this parameter, only the endpoint information for the specified region is returned. If the region is not configured, an empty list is returned.
   * 
   * @example
   * cn-hangzhou
   */
  queryRegion?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      bizType: 'BizType',
      queryRegion: 'QueryRegion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'number',
      bizType: 'string',
      queryRegion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

