// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageLatestScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The digest value of the image.
   * 
   * This parameter is required.
   * 
   * @example
   * 8f0fbdb41d3d1ade4ffdf21558443f4c03342010563bb8c43ccc09594d50****
   */
  digest?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

