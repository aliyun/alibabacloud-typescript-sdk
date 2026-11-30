// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionStatusRequest extends $dara.Model {
  instanceSource?: string;
  lang?: string;
  region?: string;
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      instanceSource: 'InstanceSource',
      lang: 'Lang',
      region: 'Region',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceSource: 'string',
      lang: 'string',
      region: 'string',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

