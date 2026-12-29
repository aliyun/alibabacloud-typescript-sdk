// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCloudBenchTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The total number of stress testing tasks to create. Valid values: **0** to **30**. Default value: **1**.
   * 
   * @example
   * 1
   */
  amount?: string;
  /**
   * @remarks
   * The ID of the backup set. You can obtain the ID by calling the [DescribeBackups](https://help.aliyun.com/document_detail/26273.html) operation.
   * 
   * @example
   * 229132
   */
  backupId?: string;
  /**
   * @remarks
   * The time of the backup. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * 
   * @example
   * 2021-04-23T13:22:14Z
   */
  backupTime?: string;
  /**
   * @remarks
   * The type of the stress testing machine. Valid values:
   * 
   * - **ECS**: You must prepare a [database gateway](https://help.aliyun.com/document_detail/64905.html) by yourself.
   * - **DAS_ECS**: An ECS instance automatically purchased and deployed by DAS.
   * 
   * This parameter is required.
   * 
   * @example
   * ECS
   */
  clientType?: string;
  /**
   * @remarks
   * The description of the stress testing task.
   * 
   * This parameter is required.
   * 
   * @example
   * test-das-bench-0501
   * 
   * **if can be null:**
   * false
   */
  description?: string;
  /**
   * @remarks
   * The endpoint of the target instance. Only ApsaraDB RDS for MySQL and PolarDB for MySQL instances are supported.
   * > This parameter is valid only when **DstType** is set to **ConnectionString**.
   * 
   * @example
   * rm-de21209****.mysql.rds.aliyuncs.com
   */
  dstConnectionString?: string;
  /**
   * @remarks
   * The ID of the target instance. Only ApsaraDB RDS for MySQL and PolarDB for MySQL instances are supported. You can invoke the [GetInstanceInspections](https://help.aliyun.com/document_detail/202857.html) operation to obtain the instance ID.
   * > This parameter is required when **DstType** is set to **Instance**.
   * 
   * @example
   * rm-2ze1jdv45i7l6****
   */
  dstInstanceId?: string;
  /**
   * @remarks
   * The port of the target instance.
   * > This parameter is valid only when **DstType** is set to **ConnectionString**.
   * 
   * @example
   * 3306
   */
  dstPort?: string;
  /**
   * @remarks
   * The privileged account of the target instance.
   * 
   * @example
   * root
   */
  dstSuperAccount?: string;
  /**
   * @remarks
   * The password of the privileged account of the target instance.
   * 
   * @example
   * test123
   */
  dstSuperPassword?: string;
  /**
   * @remarks
   * The type of the target instance. Valid values:
   * - **Instance** (default): The instance ID.
   * - **ConnectionString**: The endpoint of the instance.
   * 
   * @example
   * Instance
   */
  dstType?: string;
  /**
   * @remarks
   * The specifications of the DTS migration task. You can invoke the [DescribeCloudbenchTask](https://help.aliyun.com/document_detail/230669.html) operation to obtain the specifications.
   * > The stress testing task requires migrating the benchmark data from the source instance to the target instance first. This parameter is required when you create a DTS task.
   * 
   * @example
   * medium
   */
  dtsJobClass?: string;
  /**
   * @remarks
   * The ID of the DTS migration task. You can obtain the ID by calling the [ConfigureDtsJob](https://help.aliyun.com/document_detail/208399.html) operation.
   * > This parameter is required when a DTS task has been created in the DTS console.
   * 
   * @example
   * 23127
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The state of the stress testing task after it ends. Valid values:
   * 
   * - **WAIT_TARGET**: Prepare the target instance for stress testing.
   * - **WAIT_DBGATEWAY**: Prepare the stress testing deployment.
   * - **WAIT_SQL**: Prepare full SQL statements.
   * - **WAIT_LOGIC**: Prepare to start traffic replay.
   * 
   * > After the stress testing task reaches the state specified by EndState, the task directly enters the completed state.
   * 
   * @example
   * WAIT_TARGET
   */
  endState?: string;
  /**
   * @remarks
   * The VPC ID of the database gateway.
   * > This parameter is required when **ClientType** is set to **ECS**.
   * 
   * @example
   * vpc-t4nsnwvpbc1h76ja4****
   */
  gatewayVpcId?: string;
  /**
   * @remarks
   * The IP address or domain name of the database gateway.
   * > This parameter is required when **ClientType** is set to **ECS**.
   * 
   * @example
   * 172.30.XX.XX
   */
  gatewayVpcIp?: string;
  /**
   * @remarks
   * The replay speed of the traffic from the source instance on the target instance. The replay speed must be a positive integer. Valid values: **1** to **30**. Default value: **1**.
   * 
   * @example
   * 1
   */
  rate?: string;
  /**
   * @remarks
   * The duration of the stress testing task, in milliseconds.
   * 
   * @example
   * 86400000
   */
  requestDuration?: string;
  /**
   * @remarks
   * The end time of the stress testing task. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1608888296001
   */
  requestEndTime?: string;
  /**
   * @remarks
   * The start time of the stress testing task. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1608888296000
   */
  requestStartTime?: string;
  /**
   * @remarks
   * The duration of the generated stress testing, in milliseconds.
   * > This parameter is required when **TaskType** is set to **smart pressure test**.
   * 
   * @example
   * 86400000
   */
  smartPressureTime?: string;
  /**
   * @remarks
   * Instance ID of the source instance. Only ApsaraDB RDS for MySQL and PolarDB for MySQL instances are supported. You can obtain instance ID by calling the [GetInstanceInspections](https://help.aliyun.com/document_detail/202857.html) operation.
   * > This parameter is required when **DstType** is set to **Instance**.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-2ze1jdv45i7l6****
   */
  srcInstanceId?: string;
  /**
   * @remarks
   * A reserved parameter.
   * 
   * @example
   * None
   */
  srcPublicIp?: string;
  /**
   * @remarks
   * The privileged account of the source instance. Valid value: **admin**.
   * > This parameter is required when **DstType** is set to **Instance**.
   * 
   * @example
   * admin
   */
  srcSuperAccount?: string;
  /**
   * @remarks
   * The password of the privileged account of the source instance.
   * > This parameter is required when **DstType** is set to **Instance**.
   * 
   * @example
   * test123
   */
  srcSuperPassword?: string;
  /**
   * @remarks
   * The type of the stress testing task. Valid values:
   * - **pressure test** (default): Intelligent stress testing. Traffic captured from the target instance is replayed on the destination instance at the maximum speed supported by the destination instance specifications.
   * - **smart pressure test**: Generated stress testing. Traffic captured from the target instance over a short period is analyzed and learned to generate traffic that maintains the same business model and traffic distribution as the original traffic for continuous stress testing. This reduces the time required to collect data from the target instance and lowers storage costs and performance overhead.
   * 
   * This parameter is required.
   * 
   * @example
   * pressure test
   */
  taskType?: string;
  /**
   * @remarks
   * The temporary directory generated for stress testing.
   * 
   * @example
   * /tmp/bench/
   */
  workDir?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      backupId: 'BackupId',
      backupTime: 'BackupTime',
      clientType: 'ClientType',
      description: 'Description',
      dstConnectionString: 'DstConnectionString',
      dstInstanceId: 'DstInstanceId',
      dstPort: 'DstPort',
      dstSuperAccount: 'DstSuperAccount',
      dstSuperPassword: 'DstSuperPassword',
      dstType: 'DstType',
      dtsJobClass: 'DtsJobClass',
      dtsJobId: 'DtsJobId',
      endState: 'EndState',
      gatewayVpcId: 'GatewayVpcId',
      gatewayVpcIp: 'GatewayVpcIp',
      rate: 'Rate',
      requestDuration: 'RequestDuration',
      requestEndTime: 'RequestEndTime',
      requestStartTime: 'RequestStartTime',
      smartPressureTime: 'SmartPressureTime',
      srcInstanceId: 'SrcInstanceId',
      srcPublicIp: 'SrcPublicIp',
      srcSuperAccount: 'SrcSuperAccount',
      srcSuperPassword: 'SrcSuperPassword',
      taskType: 'TaskType',
      workDir: 'WorkDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      backupId: 'string',
      backupTime: 'string',
      clientType: 'string',
      description: 'string',
      dstConnectionString: 'string',
      dstInstanceId: 'string',
      dstPort: 'string',
      dstSuperAccount: 'string',
      dstSuperPassword: 'string',
      dstType: 'string',
      dtsJobClass: 'string',
      dtsJobId: 'string',
      endState: 'string',
      gatewayVpcId: 'string',
      gatewayVpcIp: 'string',
      rate: 'string',
      requestDuration: 'string',
      requestEndTime: 'string',
      requestStartTime: 'string',
      smartPressureTime: 'string',
      srcInstanceId: 'string',
      srcPublicIp: 'string',
      srcSuperAccount: 'string',
      srcSuperPassword: 'string',
      taskType: 'string',
      workDir: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

