// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSparkSessionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The identifier of the computing cluster that runs the Livy server. This field may be empty if the instance has not been started.
   * 
   * @example
   * AT-120N
   */
  cluster?: string;
  /**
   * @remarks
   * The reason recorded when the creation fails.
   * 
   * @example
   * Livy server startup failed.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The time when the ticket was created.
   * 
   * @example
   * 2026-11-26T03:08:56Z
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the ticket was last updated.
   * 
   * @example
   * 2026-11-26T03:10:27Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The JSON Web Token (JWT) used to access the Livy server. This field may be empty if the server has not generated a token. The example shows a fictitious token.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJleGFtcGxlIn0.example-signature
   */
  livyAccessToken?: string;
  /**
   * @remarks
   * The Livy server configuration. The value is a JSON object string in which both the key and value of each item are strings.
   * 
   * @example
   * {"livy.server.spark.total.capacity":"50"}
   */
  livyConfig?: string;
  /**
   * @remarks
   * The ID of the MaxCompute instance that runs the Livy server. This field may be empty if the instance has not been started.
   * 
   * @example
   * 20261126030000000g001abcde
   */
  livyInstId?: string;
  /**
   * @remarks
   * The name of the associated Livy server.
   * 
   * @example
   * livy-demo
   */
  livyName?: string;
  /**
   * @remarks
   * The name of the MaxCompute computing quota used by the Livy server.
   * 
   * @example
   * spark_demo_quota
   */
  livyQuotaNickName?: string;
  /**
   * @remarks
   * The status of the associated Livy server. Valid values:
   * - Waiting: Waiting to start.
   * - Starting: Starting.
   * - Running: Running.
   * - Restarting: Restarting.
   * - Terminating: Terminating.
   * - Terminated: Terminated.
   * - Failed: Failed.
   * 
   * @example
   * Running
   */
  livyStatus?: string;
  /**
   * @remarks
   * The name of the MaxCompute project to which the Livy server belongs.
   * 
   * @example
   * spark_demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The Spark session configuration retrieved from Livy, returned as a JSON object string.
   * 
   * @example
   * {"spark.executor.instances":"2"}
   */
  sparkConfig?: string;
  /**
   * @remarks
   * The identifier of the Spark session in the associated Livy server. This field may be empty if the session has not been created.
   * 
   * @example
   * 0
   */
  sparkId?: string;
  /**
   * @remarks
   * The type of the Spark session retrieved from Livy.
   * 
   * @example
   * pyspark
   */
  sparkKind?: string;
  /**
   * @remarks
   * The running status of the Spark session retrieved from Livy. A value of idle indicates that the session is ready and idle.
   * 
   * @example
   * idle
   */
  sparkState?: string;
  /**
   * @remarks
   * The asynchronous creation status. Valid values:
   * - pending: The creation is in progress.
   * - created: The creation is complete.
   * - failed: The creation failed.
   * 
   * @example
   * created
   */
  status?: string;
  /**
   * @remarks
   * The ID of the MaxCompute tenant that submitted the creation request.
   * 
   * @example
   * 2000000000000000
   */
  tenantId?: string;
  /**
   * @remarks
   * The ticket ID of the creation request.
   * 
   * @example
   * 3f82546c-fc23-49cb-97b9-001d69cc5218
   */
  ticketId?: string;
  /**
   * @remarks
   * The ID of the user that submitted the creation request.
   * 
   * @example
   * 1000000000000000
   */
  userId?: string;
  /**
   * @remarks
   * The account type of the user to which the Livy server belongs. Valid values:
   * - customer: Alibaba Cloud account.
   * - sub: RAM user.
   * - AssumedRoleUser: STS temporary identity.
   * 
   * @example
   * customer
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      cluster: 'cluster',
      errorMsg: 'errorMsg',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      livyAccessToken: 'livyAccessToken',
      livyConfig: 'livyConfig',
      livyInstId: 'livyInstId',
      livyName: 'livyName',
      livyQuotaNickName: 'livyQuotaNickName',
      livyStatus: 'livyStatus',
      projectName: 'projectName',
      sparkConfig: 'sparkConfig',
      sparkId: 'sparkId',
      sparkKind: 'sparkKind',
      sparkState: 'sparkState',
      status: 'status',
      tenantId: 'tenantId',
      ticketId: 'ticketId',
      userId: 'userId',
      userType: 'userType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cluster: 'string',
      errorMsg: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      livyAccessToken: 'string',
      livyConfig: 'string',
      livyInstId: 'string',
      livyName: 'string',
      livyQuotaNickName: 'string',
      livyStatus: 'string',
      projectName: 'string',
      sparkConfig: 'string',
      sparkId: 'string',
      sparkKind: 'string',
      sparkState: 'string',
      status: 'string',
      tenantId: 'string',
      ticketId: 'string',
      userId: 'string',
      userType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSparkSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The creation ticket and the retrieved Livy server and Spark session information.
   */
  data?: GetSparkSessionResponseBodyData;
  /**
   * @remarks
   * The error code returned if the API request fails.
   * 
   * @example
   * Bad Request
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned if the API request fails.
   * 
   * @example
   * Invalid request parameter.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the API request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 688003E1-D1B4-5468-957E-2FFB3AC8D79B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetSparkSessionResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

