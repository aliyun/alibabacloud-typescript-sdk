// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBatchUploadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The list of file MD5 hashes.
   * 
   * This parameter is required.
   */
  md5List?: string[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The file type. Valid values:
   * 
   * - **0**: unknown file type
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      md5List: 'Md5List',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      md5List: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      type: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.md5List)) {
      $dara.Model.validateArray(this.md5List);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

