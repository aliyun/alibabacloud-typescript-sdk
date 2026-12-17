// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionsRequest extends $dara.Model {
  /**
   * @example
   * 127608589417****
   */
  aliUid?: number;
  /**
   * @example
   * default
   */
  bizType?: string;
  /**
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

