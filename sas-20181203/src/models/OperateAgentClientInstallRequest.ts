// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateAgentClientInstallRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the server instances on which you want to install the Security Center agent. Separate multiple instance IDs with commas (,).
   * 
   * > You must specify either **InstanceIds** or **Uuids** to call this operation. If you specify **InstanceIds**, you must also specify **Region** and **Os**.
   * 
   * @example
   * i-uf6j8vq9l4r5ntht****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The operating system of the instance. Valid values:
   * 
   * - **linux**: Linux
   * 
   * - **windows**: Windows
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The region where the server resides. Valid values include but are not limited to:
   * 
   * - cn-hangzhou: Hangzhou
   * 
   * - cn-beijing: Beijing
   * 
   * - cn-shanghai: Shanghai
   * 
   * - cn-zhangjiakou: Zhangjiakou
   * 
   * - cn-shenzhen: Shenzhen
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUIDs of the servers on which you want to install the agent. Separate multiple UUIDs with commas (,).
   * 
   * > You must specify either **InstanceIds** or **Uuids** to call this operation.
   * 
   * @example
   * 1587bedb-fdb4-48c4-9330-************
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      instanceIds: 'InstanceIds',
      lang: 'Lang',
      os: 'Os',
      region: 'Region',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceIds: 'string',
      lang: 'string',
      os: 'string',
      region: 'string',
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

