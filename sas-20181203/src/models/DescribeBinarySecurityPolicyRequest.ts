// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBinarySecurityPolicyRequest extends $dara.Model {
  name?: string;
  resourceOwnerId?: number;
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      resourceOwnerId: 'number',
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

