// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLivyServerResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The JWT used to access the Livy server. This value may be empty if the server has not generated a token. The example is a fictitious token.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJleGFtcGxlIn0.example-signature
   */
  accessToken?: string;
  /**
   * @remarks
   * The identifier of the computing cluster that runs the Livy server. This value may be empty if the instance has not been started.
   * 
   * @example
   * AT-120N
   */
  cluster?: string;
  /**
   * @remarks
   * The configuration of the Livy server. The value is a JSON object string, where the key and value of each item are strings.
   * 
   * @example
   * {"livy.server.spark.total.capacity":"50"}
   */
  config?: string;
  /**
   * @remarks
   * The reason recorded when the Livy server fails to run.
   * 
   * @example
   * Livy server startup failed.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The time when the Livy server was created.
   * 
   * @example
   * 2026-11-26T03:08:56Z
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the Livy server was last updated.
   * 
   * @example
   * 2026-11-26T03:10:27Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The ID of the MaxCompute instance that runs the Livy server. This value may be empty if the instance has not been started.
   * 
   * @example
   * 20261126030000000g001abcde
   */
  instId?: string;
  /**
   * @remarks
   * The name of the Livy server. The name is unique within the same user.
   * 
   * @example
   * livy-demo
   */
  name?: string;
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
   * The name of the MaxCompute computing quota used by the Livy server.
   * 
   * @example
   * spark_demo_quota
   */
  quotaNickName?: string;
  /**
   * @remarks
   * The status of the Livy server. Valid values: Waiting (waiting to start), Starting (starting), Running (running), Restarting (restarting), Terminating (stopping), Terminated (stopped), and Failed (failed).
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the MaxCompute tenant to which the Livy server belongs.
   * 
   * @example
   * 2000000000000000
   */
  tenantId?: string;
  /**
   * @remarks
   * The ID of the user to which the Livy server belongs.
   * 
   * @example
   * 1000000000000000
   */
  userId?: string;
  /**
   * @remarks
   * The account type of the user to which the Livy server belongs. A value of customer indicates an Alibaba Cloud account, sub indicates a RAM user, and AssumedRoleUser indicates an STS temporary identity.
   * 
   * @example
   * customer
   */
  userType?: string;
  static names(): { [key: string]: string } {
    return {
      accessToken: 'accessToken',
      cluster: 'cluster',
      config: 'config',
      errorMsg: 'errorMsg',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      instId: 'instId',
      name: 'name',
      projectName: 'projectName',
      quotaNickName: 'quotaNickName',
      status: 'status',
      tenantId: 'tenantId',
      userId: 'userId',
      userType: 'userType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessToken: 'string',
      cluster: 'string',
      config: 'string',
      errorMsg: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      instId: 'string',
      name: 'string',
      projectName: 'string',
      quotaNickName: 'string',
      status: 'string',
      tenantId: 'string',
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

export class GetLivyServerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The running status and configuration of the specified Livy server.
   */
  data?: GetLivyServerResponseBodyData;
  /**
   * @remarks
   * The error code returned when the API request fails.
   * 
   * @example
   * Bad Request
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the API request fails.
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
      data: GetLivyServerResponseBodyData,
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

