// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSparkSessionRequest extends $dara.Model {
  /**
   * @remarks
   * The Livy server configuration used to match or create a Livy server. Both keys and values are strings.
   * 
   * @example
   * {"livy.server.spark.total.capacity":"50"}
   */
  livyConfig?: { [key: string]: string };
  /**
   * @remarks
   * The name of the Livy server to reuse. If omitted, the service matches a server from the pool and creates one if necessary.
   * 
   * @example
   * livy-demo
   */
  livyName?: string;
  /**
   * @remarks
   * The name of the MaxCompute project where the Spark session is created.
   * 
   * @example
   * spark_demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The name of the MaxCompute compute quota used by the session. If a Livy server is specified, the quota must match the quota of the Livy server.
   * 
   * @example
   * spark_demo_quota
   */
  quotaNickName?: string;
  /**
   * @remarks
   * The Spark session configuration, passed as a Base64-encoded string of a JSON object. The example configures two executors.
   * 
   * @example
   * eyJzcGFyay5leGVjdXRvci5pbnN0YW5jZXMiOiIyIn0=
   */
  sparkConfig?: string;
  static names(): { [key: string]: string } {
    return {
      livyConfig: 'livyConfig',
      livyName: 'livyName',
      projectName: 'projectName',
      quotaNickName: 'quotaNickName',
      sparkConfig: 'sparkConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      livyConfig: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      livyName: 'string',
      projectName: 'string',
      quotaNickName: 'string',
      sparkConfig: 'string',
    };
  }

  validate() {
    if(this.livyConfig) {
      $dara.Model.validateMap(this.livyConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

