// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUuidVulNumClassifyStatisticRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to query the statistics of image vulnerabilities. Valid values:
   * - true: The Uuids parameter specifies image IDs.
   * - false: The Uuids parameter specifies server UUIDs.
   * Default value: false.
   * 
   * @example
   * true
   */
  imageVul?: boolean;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The unique identifiers of the assets. If ImageVul is set to false, specify the UUIDs of the servers. If ImageVul is set to true, specify the image IDs. Separate multiple values with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * 391abd09184cbd3743d7f5ec125d****,
   * e6aeb2a5b6004479398b0bcd1160****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      imageVul: 'ImageVul',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageVul: 'boolean',
      resourceDirectoryAccountId: 'number',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

