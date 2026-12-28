// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerGroupedFieldDetailRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the conditions for searching assets. This parameter is in JSON format. Separate multiple conditions with commas (,). Example: `[{"name":"riskStatus","value":"YES"},{"name":"riskLevel","value":"2"}]`.
   * > You can search for assets by using conditions such as the instance ID, instance name, VPC ID, region, and public IP address. You can call the [DescribeCriteria](~~DescribeCriteria~~) operation to query the supported search conditions.
   * 
   * This parameter is required.
   * 
   * @example
   * [{\"name\":\"clusterId\",\"value\":\"cfd26658431084c73a48dd97328ba8acf\"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The search field. Valid values:
   * - **pod**: Pod.
   * - **appName**: Application name.
   * - **clusterId**: Cluster ID.
   * - **namespace**: Namespace.
   * - **image**: Image.
   * - **containerScan**: Container scan.
   * 
   * This parameter is required.
   * 
   * @example
   * pod
   */
  groupField?: string;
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
      criteria: 'Criteria',
      groupField: 'GroupField',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      groupField: 'string',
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

