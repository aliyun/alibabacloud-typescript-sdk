// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckCountStatisticRequest extends $dara.Model {
  /**
   * @remarks
   * The language.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. This is an Alibaba Cloud account ID.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The data statistics type. Valid values:
   * - **user**: The top 5 over-authorized users.
   * - **role**: The top 5 over-authorized roles.
   * - **instance**: The top 5 risky cloud services.
   * - **host**: The top 5 servers with baseline risks.
   * 
   * @example
   * instance
   */
  statisticType?: string;
  /**
   * @remarks
   * The task source.
   * 
   * @example
   * ["YAO_CHI"]
   */
  taskSources?: string[];
  /**
   * @remarks
   * The list of cloud service providers.
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      statisticType: 'StatisticType',
      taskSources: 'TaskSources',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      statisticType: 'string',
      taskSources: { 'type': 'array', 'itemType': 'string' },
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.taskSources)) {
      $dara.Model.validateArray(this.taskSources);
    }
    if(Array.isArray(this.vendors)) {
      $dara.Model.validateArray(this.vendors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

