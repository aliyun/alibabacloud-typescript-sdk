// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCloudbenchTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the archiving task.
   * 
   * @example
   * \"202105211430070112231480820340758****
   */
  archiveJobId?: string;
  /**
   * @remarks
   * The name of the archived Object Storage Service (OSS) table.
   * 
   * @example
   * custins15546355_161604665****
   */
  archiveOssTableName?: string;
  /**
   * @remarks
   * The SQL archiving state. Valid values:
   * 
   * - **0**: Not started.
   * - **1**: Completed.
   * - **2**: Error.
   * - **3**: Running.
   * - **4**: No download required.
   * 
   * @example
   * 1
   */
  archiveState?: number;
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
   * The backup type. Valid values:
   * 
   * - **TIMESTAMP**: By backup time.
   * - **BACKUPID**: By backup set ID.
   * 
   * @example
   * TIMESTAMP
   */
  backupType?: string;
  /**
   * @remarks
   * The substep of the stress testing task. Valid values:
   * 
   * - **NEW**: Task initialization.
   * - **WAIT_BUY_ECS**: Purchase an ECS instance.
   * - **WAIT_START_ECS**: Start the ECS instance.
   * - **WAIT_INSTALL_JDK**: Install JDK.
   * - **WAIT_INSTALL_DBGATEWAY**: Install DBGateway.
   * - **ADD_SECURITY_IPS_STEP**: Configure the security group whitelist.
   * - **ARCHIVE**: Archive full SQL statements.
   * - **DOWNLOAD**: Download the full SQL file.
   * - **PROCEED**: Preprocess the full SQL file.
   * - **PRE_LOAD**: Preload the full SQL file.
   * - **VALIDATE**: Feature verification.
   * - **PRESSURE**: Performance stress testing.
   * 
   * @example
   * PROCEED
   */
  benchStep?: string;
  /**
   * @remarks
   * The state of the stress testing substep. Valid values:
   * 
   * - **NEW**: Task initialization.
   * - **RUNNING**: Running.
   * - **FAILED**: Failed.
   * - **FINISHED**: Completed.
   * - **Terminated**: Terminated.
   * - **Deleted**: Deleted.
   * 
   * @example
   * FINISHED
   */
  benchStepStatus?: string;
  /**
   * @remarks
   * The ID of the database gateway for the stress testing machine.
   * 
   * @example
   * 58598b2af48a0193dfc16fc6964ef****
   */
  clientGatewayId?: string;
  /**
   * @remarks
   * The type of the stress testing machine. Valid values:
   * 
   * - **ECS**: You must prepare your own [database gateway](https://help.aliyun.com/document_detail/64905.html).
   * - **DAS_ECS**: The ECS instance automatically purchased and deployed by DAS.
   * 
   * @example
   * ECS
   */
  clientType?: string;
  /**
   * @remarks
   * The description of the stress testing task.
   * 
   * @example
   * test-das-bench-0501
   */
  description?: string;
  /**
   * @remarks
   * The unique identity of the target instance.
   * 
   * @example
   * hdm_d887b5ccf99fa0dc9a1e5aaac368****
   */
  dstInstanceUuid?: string;
  /**
   * @remarks
   * A reserved parameter.
   * 
   * @example
   * None
   */
  dstIp?: string;
  /**
   * @remarks
   * The port of the target instance.
   * 
   * @example
   * 3306
   */
  dstPort?: number;
  /**
   * @remarks
   * The type of the destination instance. Valid values:
   * - **Instance** (default): Target instance ID.
   * - **ConnectionString**: The endpoint of target instance.
   * 
   * @example
   * Instance
   */
  dstType?: string;
  /**
   * @remarks
   * The specifications of the DTS task.
   * 
   * @example
   * medium
   */
  dtsJobClass?: string;
  /**
   * @remarks
   * The ID of the DTS migration task.
   * 
   * @example
   * i03e3zty16i****
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The name of the Data Transmission Service (DTS) task.
   * 
   * @example
   * Migration between RDS instances
   */
  dtsJobName?: string;
  /**
   * @remarks
   * The state of the DTS task. Valid values:
   * 
   * - **0**: No DTS migration task.
   * - **1**: In progress.
   * - **2**: Completed.
   * 
   * @example
   * 1
   */
  dtsJobState?: number;
  /**
   * @remarks
   * The state of the DTS task. Valid values:
   * 
   * - **NOT_STARTED**: Not started.
   * - **PRE_CHECKING**: Prechecking.
   * - **PRE_CHECK_FAILED**: Precheck failed.
   * - **CHECKING**: Checking.
   * - **MIGRATING**: Migrating.
   * - **CATCHED**: Caught up.
   * - **SUSPENDING**: Suspending.
   * - **MIGRATION_FAILED**: Migration failed.
   * - **FINISHED**: Completed.
   * - **INITIALIZING**: Initializing synchronization.
   * - **INITIALIZE_FAILED**: Synchronization initialization failed.
   * - **SYNCHRONIZING**: Synchronizing.
   * - **MODIFYING**: Modifying synchronization objects.
   * - **SWITCHING**: Switching.
   * - **FAILED**: Failed.
   * 
   * @example
   * PRE_CHECKING
   */
  dtsJobStatus?: string;
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * @example
   * i-bp1ecr5go2go1****
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The state of the stress testing task after it ends. Valid values:
   * 
   * - **WAIT_TARGET**: Prepare the target instance for stress testing.
   * - **WAIT_DBGATEWAY**: Prepare the stress testing deployment.
   * - **WAIT_SQL**: Prepare full SQL statements.
   * - **WAIT_LOGIC**: Prepare to start traffic replay.
   * 
   * > After the stress testing task reaches the state specified in EndState, the task directly reaches the completed state.
   * 
   * @example
   * WAIT_LOGIC
   */
  endState?: string;
  /**
   * @remarks
   * The error code returned by the internal stress testing task.
   * 
   * @example
   * 10910
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the task fails.
   * 
   * @example
   * DTS-070211: Connect Source DB failed. cause by [com.mysql.jdbc.exceptions.jdbc4.MySQLNonTransientConnectionException:Could not create connection to database server. Attempted reconnect 3 times. Giving up.][com.mysql.jdbc.exceptions.jdbc4.CommunicationsException:Communications link failure\n\nThe last packet sent successfully to the server was 0 milliseconds ago. The driver has not received any packets from the server.][java.net.ConnectException:Connection timed out (Connection timed out)] About more information in [https://yq.aliyun.com/articles/499178].
   */
  errorMessage?: string;
  /**
   * @remarks
   * The additional information.
   * 
   * @example
   * Null
   */
  external?: string;
  /**
   * @remarks
   * The stress testing multiplier. The replay multiplier must be a positive integer. Valid values: **0** to **30**. Default value: **1**.
   * 
   * @example
   * 1
   */
  rate?: number;
  /**
   * @remarks
   * The duration of the stress testing task.
   * 
   * @example
   * 864000
   */
  requestDuration?: number;
  /**
   * @remarks
   * The time taken to generate the stress test, in milliseconds.
   * 
   * @example
   * 86400000
   */
  smartPressureTime?: number;
  /**
   * @remarks
   * The source of the task. Valid values:
   * 
   * - **DAS**
   * - **OPEN_API**
   * 
   * @example
   * DAS
   */
  source?: string;
  /**
   * @remarks
   * The reuse information of full SQL statements.
   * 
   * @example
   * {"sqlUuid":"task_a37d2f07-45cb-****-a2a6-c66c62****","metaUuid":"task_211e2561-5c0c-486b-864c-56b511****","sqlFile":"cl-1620057600000-1800626.sc","metaFile":"cl-1620057600000-180****.meta"}
   */
  sqlCompleteReuse?: string;
  /**
   * @remarks
   * The database type of the source instance.
   * 
   * @example
   * RDS
   */
  srcInstanceArea?: string;
  /**
   * @remarks
   * The UUID of the source instance.
   * 
   * @example
   * a364e414-e68b-4e5c-9166-65b3a153****
   */
  srcInstanceUuid?: string;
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
   * The current state of the stress testing task. Valid values:
   * 
   * - **WAIT_TARGET**: Prepare the target instance for stress testing.
   * - **WAIT_DBGATEWAY**: Prepare the stress testing deployment.
   * - **WAIT_SQL**: Prepare full SQL statements.
   * - **WAIT_LOGIC**: Prepare to start traffic replay.
   * 
   * @example
   * WAIT_TARGET
   */
  state?: string;
  /**
   * @remarks
   * The running state of the stress testing task. Valid values:
   * 
   * - **SUCCESS**: Successful.
   * - **IGNORED**: Ignored.
   * - **RUNNING**: Running.
   * - **EXCEPTION**: Exception.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The names of the tables involved in the stress test.
   * 
   * @example
   * [{"TABLE_NAME":"customer1","TABLE_SCHEMA":"tpcc"}]
   */
  tableSchema?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * e5cec704-0518-430f-8263-76f4dcds****
   */
  taskId?: string;
  /**
   * @remarks
   * The type of the stress testing task. Valid values:
   * - **pressure test** (default): Intelligent stress testing. Traffic captured from the target instance is replayed on the destination instance at the maximum speed supported by the destination instance specifications.
   * - **smart pressure test**: Generated stress testing. Traffic captured from the target instance within a short period is analyzed and learned to generate traffic that has basically the same business model and traffic distribution as the original traffic for continuous stress testing. This reduces the time required to collect data from the target instance and lowers storage costs and performance overhead.
   * 
   * @example
   * pressure test
   */
  taskType?: string;
  /**
   * @remarks
   * The consumption topic of Kafka.
   * 
   * @example
   * das
   */
  topic?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID.
   * 
   * @example
   * 109141182625****
   */
  userId?: string;
  /**
   * @remarks
   * The version of the stress testing task. Valid values:
   * 
   * - **V2.0**
   * - **V3.0**
   * 
   * @example
   * V3.0
   */
  version?: string;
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
      archiveJobId: 'ArchiveJobId',
      archiveOssTableName: 'ArchiveOssTableName',
      archiveState: 'ArchiveState',
      backupId: 'BackupId',
      backupType: 'BackupType',
      benchStep: 'BenchStep',
      benchStepStatus: 'BenchStepStatus',
      clientGatewayId: 'ClientGatewayId',
      clientType: 'ClientType',
      description: 'Description',
      dstInstanceUuid: 'DstInstanceUuid',
      dstIp: 'DstIp',
      dstPort: 'DstPort',
      dstType: 'DstType',
      dtsJobClass: 'DtsJobClass',
      dtsJobId: 'DtsJobId',
      dtsJobName: 'DtsJobName',
      dtsJobState: 'DtsJobState',
      dtsJobStatus: 'DtsJobStatus',
      ecsInstanceId: 'EcsInstanceId',
      endState: 'EndState',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      external: 'External',
      rate: 'Rate',
      requestDuration: 'RequestDuration',
      smartPressureTime: 'SmartPressureTime',
      source: 'Source',
      sqlCompleteReuse: 'SqlCompleteReuse',
      srcInstanceArea: 'SrcInstanceArea',
      srcInstanceUuid: 'SrcInstanceUuid',
      srcPublicIp: 'SrcPublicIp',
      state: 'State',
      status: 'Status',
      tableSchema: 'TableSchema',
      taskId: 'TaskId',
      taskType: 'TaskType',
      topic: 'Topic',
      userId: 'UserId',
      version: 'Version',
      workDir: 'WorkDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archiveJobId: 'string',
      archiveOssTableName: 'string',
      archiveState: 'number',
      backupId: 'string',
      backupType: 'string',
      benchStep: 'string',
      benchStepStatus: 'string',
      clientGatewayId: 'string',
      clientType: 'string',
      description: 'string',
      dstInstanceUuid: 'string',
      dstIp: 'string',
      dstPort: 'number',
      dstType: 'string',
      dtsJobClass: 'string',
      dtsJobId: 'string',
      dtsJobName: 'string',
      dtsJobState: 'number',
      dtsJobStatus: 'string',
      ecsInstanceId: 'string',
      endState: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      external: 'string',
      rate: 'number',
      requestDuration: 'number',
      smartPressureTime: 'number',
      source: 'string',
      sqlCompleteReuse: 'string',
      srcInstanceArea: 'string',
      srcInstanceUuid: 'string',
      srcPublicIp: 'string',
      state: 'string',
      status: 'string',
      tableSchema: 'string',
      taskId: 'string',
      taskType: 'string',
      topic: 'string',
      userId: 'string',
      version: 'string',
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

export class DescribeCloudbenchTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of detailed information, including the total number of entries and error codes.
   */
  data?: DescribeCloudbenchTaskResponseBodyData;
  /**
   * @remarks
   * The message returned for the request.
   * > If the request is successful, **Successful** is returned. If the request fails, an error message such as an error code is returned.
   * 
   * @example
   * Successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * B6D17591-B48B-4D31-9CD6-9B9796B2****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DescribeCloudbenchTaskResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

