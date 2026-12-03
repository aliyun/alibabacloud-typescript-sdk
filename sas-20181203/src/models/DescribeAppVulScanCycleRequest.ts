// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAppVulScanCycleRequest extends $dara.Model {
  resourceDirectoryAccountId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

