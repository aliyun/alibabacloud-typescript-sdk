// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteSparkWarehouseBatchSQLRequest extends $dara.Model {
  /**
   * @remarks
   * The client type specified by the customer for the submission. It can be any valid English string, such as Aliyun Dataworks.
   * 
   * @example
   * Dataworks。
   */
  agency?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-bp11q28kvl688****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The maximum amount of sampled data to be written to OSS. Unit: MB. Default value: 4096. Because the size of compressed files is difficult to estimate accurately, the actual amount of data written to OSS will be less than the configured value.
   * 
   * @example
   * 4096
   */
  executeResultLimit?: number;
  /**
   * @remarks
   * The maximum allowed execution duration. Unit: seconds. If a batch of SQL statements fails to be executed successfully for a long time after submission, it is marked as a timeout failure. Default value: 360000, which is equivalent to 100 hours.
   * 
   * @example
   * 3600000
   */
  executeTimeLimitInSeconds?: number;
  /**
   * @remarks
   * The SQL statements to be executed in batches. Separate multiple SQL statements with semicolons (;). The execution engine executes these SQL statements sequentially in the same session.
   * 
   * This parameter is required.
   * 
   * @example
   * CREATE TABLE user(id INT, name STRING);
   * INSERT INTO t VALUE(1, \"Bob\");
   * SELECT * FROM t;
   */
  query?: string;
  /**
   * @remarks
   * The resource group name.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  resourceGroupName?: string;
  /**
   * @remarks
   * The additional runtime parameters for SQL execution. The input must be a JSON string.
   * 
   * You can specify all runtime SQL configurations documented in the official Apache Spark documentation.
   * 
   * This parameter also includes control parameters for the current API to control the behavior of writing data to OSS. The descriptions are as follows:
   * 
   * ‒ `spark.adb.sqlOutputFormat`: the file format of the data written to OSS. Default value: `CSV`. Valid values: `CSV` and `JSON`.
   * 
   * ‒ `spark.adb.sqlOutputPartitions`: the number of partitions for the SQL results written to OSS. Default value: 1.
   * 
   * ‒ `spark.adb.sqlOutputLocation`: the OSS path to which the data is written. The sampled SQL execution results are written to this path. If this parameter is left empty, the sampled SQL execution results are not written to OSS.
   * 
   * ‒ `spark.adb.sqlIgnorePersistError`: specifies whether to ignore errors that occur when writing sampled results. Default value: `false`. If this parameter is set to `true`, the execution process is not interrupted when the SQL statement is executed successfully but the sampled results fail to be written to OSS.
   * 
   * @example
   * {
   *  "OSSURL": "oss://testBucketname/"
   * }
   */
  runtimeConfig?: string;
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * adb_demo
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      agency: 'Agency',
      DBClusterId: 'DBClusterId',
      executeResultLimit: 'ExecuteResultLimit',
      executeTimeLimitInSeconds: 'ExecuteTimeLimitInSeconds',
      query: 'Query',
      resourceGroupName: 'ResourceGroupName',
      runtimeConfig: 'RuntimeConfig',
      schema: 'Schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agency: 'string',
      DBClusterId: 'string',
      executeResultLimit: 'number',
      executeTimeLimitInSeconds: 'number',
      query: 'string',
      resourceGroupName: 'string',
      runtimeConfig: 'string',
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

