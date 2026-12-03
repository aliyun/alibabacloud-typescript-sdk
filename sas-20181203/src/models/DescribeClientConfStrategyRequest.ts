// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeClientConfStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the client resource tag to query.
   * 
   * This parameter is required.
   * 
   * @example
   * machineResource
   */
  tag?: string;
  /**
   * @remarks
   * The tag value of the asset. Valid values:
   * - major
   * - advanced
   * - basic
   * 
   * This parameter is required.
   * 
   * @example
   * major
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tag: 'Tag',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      tag: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

