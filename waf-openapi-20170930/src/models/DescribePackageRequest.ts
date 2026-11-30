// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePackageRequest extends $dara.Model {
  region?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      region: 'Region',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      region: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

