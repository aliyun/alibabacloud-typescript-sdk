// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNotificationTargetsRequest extends $dara.Model {
  /**
   * @example
   * ops@example.com
   */
  address?: string;
  /**
   * @example
   * EMAIL
   */
  channelType?: string;
  /**
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @example
   * 运维
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      channelType: 'channelType',
      maxResults: 'maxResults',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      channelType: 'string',
      maxResults: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

