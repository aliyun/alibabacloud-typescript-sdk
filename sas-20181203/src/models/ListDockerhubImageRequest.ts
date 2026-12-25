// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDockerhubImageRequest extends $dara.Model {
  /**
   * @remarks
   * The image query condition. Supports queries in the `[namespace/]repoName[:version]` format. The query conditions in `[]` are optional.
   * 
   * This parameter is required.
   * 
   * @example
   * python:3.9
   */
  query?: string;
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
      query: 'Query',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      query: 'string',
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

